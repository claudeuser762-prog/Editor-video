package ai.nexus.estudio;

import android.annotation.SuppressLint;
import android.app.Presentation;
import android.graphics.*;
import android.hardware.display.*;
import android.media.*;
import android.opengl.*;
import android.os.*;
import android.view.*;
import android.webkit.*;
import java.io.*;
import java.nio.*;
import java.util.*;
import java.util.concurrent.*;
import org.json.JSONArray;

/** Abre a cena numa tela virtual, espera cada quadro ficar pronto e grava em MP4. */
final class Render extends Thread {
    private static final int FAIXA = 32, FPS = 30;
    private final Main main; private final String pasta; private final int w, h, total; private final float grao;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private final BlockingQueue<String> recado = new LinkedBlockingQueue<>();
    private final Semaphore chegou = new Semaphore(0);
    private volatile boolean parar; private volatile String erroPagina;
    private VirtualDisplay tela; private Presentation palco; private WebView web; private ImageReader leitor; private HandlerThread ht;
    private MediaCodec cod; private Surface entrada; private MediaMuxer mux; private int trilhaV = -1, trilhaA = -1; private boolean aberto; private long ultPts = -1;
    private final List<byte[]> som = new ArrayList<>(); private final List<MediaCodec.BufferInfo> somInfo = new ArrayList<>(); private MediaFormat somFmt; private int somPos;
    private EGLDisplay ed = EGL14.EGL_NO_DISPLAY; private EGLContext ec; private EGLSurface es; private int prog, tex, vbo, uSemente, largTex;
    private ByteBuffer copia; private int[] ant; private int parados, pretos; private final JSONArray avisos = new JSONArray();

    Render(Main m, String p, int w, int h, int total, float grao) { super("gravador"); main = m; pasta = p; this.w = w; this.h = h; this.total = total; this.grao = grao; }
    void cancela() { parar = true; chegou.release(); recado.offer("para"); }

    @Override public void run() {
        File saida = null, fim = null; String erro = null; boolean ok = false; long t0 = SystemClock.elapsedRealtime();
        try {
            File dir = Arquivos.resolve(main, pasta); saida = new File(dir, "parcial.mp4"); fim = new File(dir, "video.mp4");
            codificaSom(new File(dir, "mix.wav")); preparaVideo(saida); abreTela();
            String r = recado.poll(180, TimeUnit.SECONDS); if (parar) throw new InterruptedException(); if (r == null) throw new IOException("a página de render não abriu"); if (!r.equals("ok")) throw new IOException(r);
            long aviso = 0;
            for (int n = 0; n < total; n++) {
                umQuadro(n); escoa(false);
                long t = SystemClock.elapsedRealtime(); if (t - aviso > 400) { aviso = t; main.js("andamento", (n + 1.0) / total, (t - t0) / 1000.0); }
            }
            cod.signalEndOfInputStream(); escoa(true); fechaCena(total);
            while (somPos < som.size()) escreveSom(Long.MAX_VALUE);
            mux.stop(); mux.release(); mux = null; ok = saida.renameTo(fim); if (!ok) erro = "não consegui guardar o arquivo";
        } catch (InterruptedException e) { erro = "cancelado"; }
        catch (Throwable e) { erro = parar ? "cancelado" : e.getMessage() == null ? e.toString() : e.getMessage(); android.util.Log.e("NEXUS", "render", e); }
        finally { limpa(); if (!ok && saida != null) saida.delete(); }
        main.acabou(); main.js("gravado", ok, ok ? "" : erro, avisos, (SystemClock.elapsedRealtime() - t0) / 1000.0);
    }

    // ---------- tela virtual ----------
    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface", "WrongConstant"})
    private void abreTela() throws Exception {
        ht = new HandlerThread("leitor"); ht.start();
        leitor = ImageReader.newInstance(w, h + FAIXA, PixelFormat.RGBA_8888, 3); leitor.setOnImageAvailableListener(r -> chegou.release(), new Handler(ht.getLooper()));
        CountDownLatch pronto = new CountDownLatch(1); Throwable[] falha = {null};
        ui.post(() -> {
            try {
                tela = main.getSystemService(DisplayManager.class).createVirtualDisplay("nexus", w, h + FAIXA, 160, leitor.getSurface(), DisplayManager.VIRTUAL_DISPLAY_FLAG_OWN_CONTENT_ONLY);
                palco = new Presentation(main, tela.getDisplay(), android.R.style.Theme_Material_NoActionBar_Fullscreen); palco.setCancelable(false);
                web = new WebView(palco.getContext()); web.setBackgroundColor(0xff000000); WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setUseWideViewPort(true); s.setTextZoom(100); s.setMediaPlaybackRequiresUserGesture(false); web.setInitialScale(100); web.setVerticalScrollBarEnabled(false); web.setHorizontalScrollBarEnabled(false);
                web.addJavascriptInterface(new Object() {
                    @JavascriptInterface public void pronto() { recado.offer("ok"); }
                    @JavascriptInterface public void erro(String m) { erroPagina = m; recado.offer(m); chegou.release(); }
                }, "Gravador");
                web.setWebViewClient(new WebViewClient() {
                    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return "blob".equals(r.getUrl().getScheme()) || "data".equals(r.getUrl().getScheme()) ? null : Arquivos.responde(main, r); }
                    @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { erroPagina = "faltou memória para renderizar"; recado.offer(erroPagina); chegou.release(); return true; }
                });
                palco.setContentView(web, new ViewGroup.LayoutParams(w, h + FAIXA));
                Window j = palco.getWindow(); j.setLayout(w, h + FAIXA); j.addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS | WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE); j.setGravity(Gravity.TOP | Gravity.LEFT); j.setWindowAnimations(0);
                palco.show(); web.loadUrl("https://" + Arquivos.CASA + "/quadro.html#" + pasta);
            } catch (Throwable e) { falha[0] = e; }
            pronto.countDown();
        });
        pronto.await(); if (falha[0] != null) throw new IOException("tela virtual: " + falha[0].getMessage(), falha[0]);
    }

    private void umQuadro(int n) throws Exception {
        for (int volta = 0; volta < 5; volta++) { // aparelho lento: cada nova tentativa espera mais
            ui.post(() -> { if (web != null) web.evaluateJavascript("quadro(" + n + ")", null); });
            long ate = SystemClock.elapsedRealtime() + (n == 0 ? 20000 : 5000) * (volta + 1);
            while (true) {
                if (parar) throw new InterruptedException(); if (erroPagina != null) throw new IOException(erroPagina);
                Image im = leitor.acquireLatestImage(); boolean certo = false;
                if (im != null) try { int m = marca(im); certo = m == n + 1; if (certo) sobe(im, n); else if (volta > 0) android.util.Log.w("NEXUS", "esperava " + (n + 1) + ", veio " + m); } finally { im.close(); }
                if (certo) { desenha(n); return; } // só depois de devolver a imagem à tela virtual
                long falta = ate - SystemClock.elapsedRealtime(); if (falta <= 0) break; chegou.tryAcquire(falta, TimeUnit.MILLISECONDS); chegou.drainPermits();
            }
        }
        throw new IOException("o quadro " + n + " não ficou pronto");
    }

    /** Lê o número escrito na faixa de baixo; -1 se a paridade não bate. */
    private int marca(Image im) {
        Image.Plane p = im.getPlanes()[0]; ByteBuffer b = p.getBuffer(); int v = 0, uns = 0;
        for (int i = 0; i < 16; i++) {
            int o = (h + FAIXA / 2) * p.getRowStride() + (int) ((i + .5f) * w / 16) * p.getPixelStride(); boolean um = (b.get(o + 1) & 255) > 127;
            if (i < 15) { if (um) { v |= 1 << i; uns++; } } else if (um != (uns % 2 == 0)) return -1;
        }
        return v;
    }

    // ---------- GPU e vídeo ----------
    private void preparaVideo(File saida) throws IOException {
        MediaFormat f = MediaFormat.createVideoFormat("video/avc", w, h);
        f.setInteger(MediaFormat.KEY_COLOR_FORMAT, MediaCodecInfo.CodecCapabilities.COLOR_FormatSurface); f.setInteger(MediaFormat.KEY_BIT_RATE, (int) (12_000_000L * w * h / (1080 * 1920))); f.setInteger(MediaFormat.KEY_FRAME_RATE, FPS); f.setInteger(MediaFormat.KEY_I_FRAME_INTERVAL, 1);
        f.setInteger(MediaFormat.KEY_COLOR_STANDARD, MediaFormat.COLOR_STANDARD_BT709); f.setInteger(MediaFormat.KEY_COLOR_RANGE, MediaFormat.COLOR_RANGE_LIMITED); f.setInteger(MediaFormat.KEY_COLOR_TRANSFER, MediaFormat.COLOR_TRANSFER_SDR_VIDEO);
        cod = MediaCodec.createEncoderByType("video/avc"); cod.configure(f, null, null, MediaCodec.CONFIGURE_FLAG_ENCODE); entrada = cod.createInputSurface(); cod.start(); mux = new MediaMuxer(saida.getPath(), MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4);
        ed = EGL14.eglGetDisplay(EGL14.EGL_DEFAULT_DISPLAY); int[] v = new int[2]; EGL14.eglInitialize(ed, v, 0, v, 1);
        EGLConfig[] c = new EGLConfig[1]; int[] q = new int[1];
        EGL14.eglChooseConfig(ed, new int[]{EGL14.EGL_RED_SIZE, 8, EGL14.EGL_GREEN_SIZE, 8, EGL14.EGL_BLUE_SIZE, 8, EGL14.EGL_RENDERABLE_TYPE, EGLExt.EGL_OPENGL_ES3_BIT_KHR, EGLExt.EGL_RECORDABLE_ANDROID, 1, EGL14.EGL_NONE}, 0, c, 0, 1, q, 0); if (q[0] == 0) throw new IOException("GPU sem suporte");
        ec = EGL14.eglCreateContext(ed, c[0], EGL14.EGL_NO_CONTEXT, new int[]{EGL14.EGL_CONTEXT_CLIENT_VERSION, 3, EGL14.EGL_NONE}, 0); es = EGL14.eglCreateWindowSurface(ed, c[0], entrada, new int[]{EGL14.EGL_NONE}, 0);
        if (!EGL14.eglMakeCurrent(ed, es, es, ec)) throw new IOException("GPU ocupada");
        prog = programa("#version 300 es\nlayout(location=0) in vec2 p; out vec2 u; void main(){u=vec2(p.x*.5+.5,.5-p.y*.5); gl_Position=vec4(p,0.,1.);}",
            "#version 300 es\nprecision highp float; in vec2 u; out vec4 c; uniform sampler2D t; uniform float s,g,k; uniform vec2 r;\nfloat h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}\nvoid main(){vec2 q=floor(u*r)+s; c=vec4(clamp(texture(t,vec2(u.x*k,u.y)).rgb+(h(q)+h(q+71.3)-1.)*g,0.,1.),1.);}");
        int[] i = new int[1]; GLES30.glGenTextures(1, i, 0); tex = i[0]; GLES30.glBindTexture(GLES30.GL_TEXTURE_2D, tex); for (int k : new int[]{GLES30.GL_TEXTURE_MIN_FILTER, GLES30.GL_TEXTURE_MAG_FILTER}) GLES30.glTexParameteri(GLES30.GL_TEXTURE_2D, k, GLES30.GL_NEAREST);
        GLES30.glTexParameteri(GLES30.GL_TEXTURE_2D, GLES30.GL_TEXTURE_WRAP_S, GLES30.GL_CLAMP_TO_EDGE); GLES30.glTexParameteri(GLES30.GL_TEXTURE_2D, GLES30.GL_TEXTURE_WRAP_T, GLES30.GL_CLAMP_TO_EDGE);
        FloatBuffer fb = ByteBuffer.allocateDirect(32).order(ByteOrder.nativeOrder()).asFloatBuffer(); fb.put(new float[]{-1, -1, 1, -1, -1, 1, 1, 1}).flip(); GLES30.glGenBuffers(1, i, 0); vbo = i[0]; GLES30.glBindBuffer(GLES30.GL_ARRAY_BUFFER, vbo); GLES30.glBufferData(GLES30.GL_ARRAY_BUFFER, 32, fb, GLES30.GL_STATIC_DRAW); GLES30.glEnableVertexAttribArray(0); GLES30.glVertexAttribPointer(0, 2, GLES30.GL_FLOAT, false, 0, 0);
        GLES30.glUseProgram(prog); uSemente = GLES30.glGetUniformLocation(prog, "s"); GLES30.glViewport(0, 0, w, h); GLES30.glUniform2f(GLES30.glGetUniformLocation(prog, "r"), w, h); GLES30.glUniform1f(GLES30.glGetUniformLocation(prog, "g"), grao * .4f);
    }
    private static int programa(String a, String b) throws IOException {
        int p = GLES30.glCreateProgram(); String[] s = {a, b}; int[] t = {GLES30.GL_VERTEX_SHADER, GLES30.GL_FRAGMENT_SHADER}, ok = new int[1];
        for (int i = 0; i < 2; i++) { int x = GLES30.glCreateShader(t[i]); GLES30.glShaderSource(x, s[i]); GLES30.glCompileShader(x); GLES30.glGetShaderiv(x, GLES30.GL_COMPILE_STATUS, ok, 0); if (ok[0] == 0) throw new IOException(GLES30.glGetShaderInfoLog(x)); GLES30.glAttachShader(p, x); }
        GLES30.glLinkProgram(p); return p;
    }
    private void sobe(Image im, int n) throws IOException {
        Image.Plane p = im.getPlanes()[0]; ByteBuffer o = p.getBuffer(); o.rewind();
        // Cópia em memória comum: alguns drivers travam ao ler direto da memória da tela virtual.
        if (copia == null || copia.capacity() < o.remaining()) copia = ByteBuffer.allocateDirect(p.getRowStride() * (h + FAIXA)); copia.clear(); copia.put(o); copia.rewind(); ByteBuffer b = copia; vigia(b, p.getRowStride(), p.getPixelStride(), n); if (n == Math.min(40, total / 3)) capa(b, p.getRowStride() / p.getPixelStride());
        // A textura inclui a sobra que o aparelho deixa no fim de cada linha; o shader lê só a parte útil.
        int larg = p.getRowStride() / p.getPixelStride();
        if (larg != largTex) { GLES30.glTexImage2D(GLES30.GL_TEXTURE_2D, 0, GLES30.GL_RGBA, larg, h, 0, GLES30.GL_RGBA, GLES30.GL_UNSIGNED_BYTE, null); GLES30.glUniform1f(GLES30.glGetUniformLocation(prog, "k"), (float) w / larg); largTex = larg; }
        b.rewind(); GLES30.glTexSubImage2D(GLES30.GL_TEXTURE_2D, 0, 0, 0, larg, h, GLES30.GL_RGBA, GLES30.GL_UNSIGNED_BYTE, b);
    }
    private void desenha(int n) throws IOException {
        GLES30.glUniform1f(uSemente, n * 17 % 1009); GLES30.glDrawArrays(GLES30.GL_TRIANGLE_STRIP, 0, 4); int eg = GLES30.glGetError(); if (eg != 0) throw new IOException("GPU: erro " + eg); EGLExt.eglPresentationTimeANDROID(ed, es, n * 1_000_000_000L / FPS); if (!EGL14.eglSwapBuffers(ed, es)) throw new IOException("o gravador parou");
    }

    private void capa(ByteBuffer b, int larg) throws IOException {
        Bitmap tudo = Bitmap.createBitmap(larg, h + FAIXA, Bitmap.Config.ARGB_8888), so; b.rewind(); if (b.remaining() < tudo.getByteCount()) return; tudo.copyPixelsFromBuffer(b); b.rewind(); so = Bitmap.createBitmap(tudo, 0, 0, w, h);
        try (OutputStream o = new FileOutputStream(Arquivos.resolve(main, pasta + "/capa.jpg"))) { so.compress(Bitmap.CompressFormat.JPEG, 85, o); } so.recycle(); tudo.recycle();
    }

    /** Supervisor: tela preta ou imagem parada por tempo demais. */
    private void vigia(ByteBuffer b, int linha, int px, int n) {
        int[] v = new int[24 * 40]; long soma = 0; int mud = 0; for (int y = 0; y < 40; y++) for (int x = 0; x < 24; x++) { int o = (y * h / 40 + 5) * linha + (x * w / 24 + 5) * px, i = y * 24 + x; v[i] = ((b.get(o) & 255) + 2 * (b.get(o + 1) & 255) + (b.get(o + 2) & 255)) >> 2; soma += v[i]; if (ant != null && Math.abs(v[i] - ant[i]) > 1) mud++; }
        boolean parado = ant != null && mud == 0, preto = soma < v.length * 6L; ant = v; if (!parado && parados >= FPS * 2) avisos.put(String.format(Locale.ROOT, "imagem parada em %.1fs", (n - parados) / (double) FPS)); if (!preto && pretos >= 8) avisos.put(String.format(Locale.ROOT, "tela preta em %.1fs", (n - pretos) / (double) FPS)); parados = parado ? parados + 1 : 0; pretos = preto ? pretos + 1 : 0;
    }
    private void fechaCena(int n) { if (parados >= FPS * 2) avisos.put(String.format(Locale.ROOT, "imagem parada em %.1fs", (n - parados) / (double) FPS)); if (pretos >= 8) avisos.put(String.format(Locale.ROOT, "tela preta em %.1fs", (n - pretos) / (double) FPS)); }

    private void escoa(boolean fim) throws IOException {
        MediaCodec.BufferInfo bi = new MediaCodec.BufferInfo(); long ate = SystemClock.elapsedRealtime() + 30000;
        while (true) {
            int k = cod.dequeueOutputBuffer(bi, fim ? 10000 : 0);
            if (k == MediaCodec.INFO_TRY_AGAIN_LATER) { if (!fim) return; if (SystemClock.elapsedRealtime() > ate) throw new IOException("o codificador não terminou"); }
            else if (k == MediaCodec.INFO_OUTPUT_FORMAT_CHANGED) { trilhaV = mux.addTrack(cod.getOutputFormat()); if (somFmt != null) trilhaA = mux.addTrack(somFmt); mux.start(); aberto = true; }
            else if (k >= 0) {
                ByteBuffer b = cod.getOutputBuffer(k);
                if ((bi.flags & MediaCodec.BUFFER_FLAG_CODEC_CONFIG) == 0 && bi.size > 0 && aberto) { if (bi.presentationTimeUs <= ultPts) bi.presentationTimeUs = ultPts + 1; ultPts = bi.presentationTimeUs; escreveSom(ultPts); mux.writeSampleData(trilhaV, b, bi); }
                cod.releaseOutputBuffer(k, false); if ((bi.flags & MediaCodec.BUFFER_FLAG_END_OF_STREAM) != 0) return;
            }
        }
    }
    private void escreveSom(long ate) { while (somPos < som.size() && somInfo.get(somPos).presentationTimeUs <= ate) { mux.writeSampleData(trilhaA, ByteBuffer.wrap(som.get(somPos)), somInfo.get(somPos)); somPos++; } }

    // ---------- som: WAV 48 kHz estéreo -> AAC ----------
    private void codificaSom(File wav) throws IOException, InterruptedException {
        MediaFormat f = MediaFormat.createAudioFormat("audio/mp4a-latm", 48000, 2); f.setInteger(MediaFormat.KEY_AAC_PROFILE, MediaCodecInfo.CodecProfileLevel.AACObjectLC); f.setInteger(MediaFormat.KEY_BIT_RATE, 192000); f.setInteger(MediaFormat.KEY_MAX_INPUT_SIZE, 16384);
        MediaCodec c = MediaCodec.createEncoderByType("audio/mp4a-latm"); c.configure(f, null, null, MediaCodec.CONFIGURE_FLAG_ENCODE); c.start();
        try (BufferedInputStream in = new BufferedInputStream(new FileInputStream(wav), 1 << 16)) {
            if (in.skip(44) != 44) throw new IOException("som vazio"); byte[] b = new byte[4096]; long lidos = 0; boolean acabou = false; MediaCodec.BufferInfo bi = new MediaCodec.BufferInfo();
            while (true) {
                if (parar) throw new InterruptedException();
                if (!acabou) { int k = c.dequeueInputBuffer(5000); if (k >= 0) { int q = 0, z; while (q < b.length && (z = in.read(b, q, b.length - q)) > 0) q += z; long t = lidos / 4 * 1_000_000L / 48000; if (q <= 0) { c.queueInputBuffer(k, 0, 0, t, MediaCodec.BUFFER_FLAG_END_OF_STREAM); acabou = true; } else { c.getInputBuffer(k).put(b, 0, q); c.queueInputBuffer(k, 0, q, t, 0); lidos += q; } } }
                int k; while ((k = c.dequeueOutputBuffer(bi, acabou ? 5000 : 0)) != MediaCodec.INFO_TRY_AGAIN_LATER) {
                    if (k == MediaCodec.INFO_OUTPUT_FORMAT_CHANGED) somFmt = c.getOutputFormat();
                    else if (k >= 0) { if ((bi.flags & MediaCodec.BUFFER_FLAG_CODEC_CONFIG) == 0 && bi.size > 0) { byte[] d = new byte[bi.size]; ByteBuffer o = c.getOutputBuffer(k); o.position(bi.offset); o.get(d); som.add(d); MediaCodec.BufferInfo i = new MediaCodec.BufferInfo(); i.set(0, bi.size, bi.presentationTimeUs, 0); somInfo.add(i); } c.releaseOutputBuffer(k, false); if ((bi.flags & MediaCodec.BUFFER_FLAG_END_OF_STREAM) != 0) return; }
                }
            }
        } finally { c.stop(); c.release(); }
    }

    private void limpa() {
        CountDownLatch l = new CountDownLatch(1);
        ui.post(() -> { try { if (palco != null) palco.dismiss(); if (web != null) { web.destroy(); web = null; } if (tela != null) tela.release(); } catch (Throwable ignored) {} l.countDown(); });
        try { l.await(5, TimeUnit.SECONDS); } catch (InterruptedException ignored) {}
        if (leitor != null) leitor.close(); if (ht != null) ht.quitSafely();
        if (ed != EGL14.EGL_NO_DISPLAY) { EGL14.eglMakeCurrent(ed, EGL14.EGL_NO_SURFACE, EGL14.EGL_NO_SURFACE, EGL14.EGL_NO_CONTEXT); if (es != null) EGL14.eglDestroySurface(ed, es); if (ec != null) EGL14.eglDestroyContext(ed, ec); EGL14.eglTerminate(ed); }
        try { if (cod != null) { cod.stop(); cod.release(); } } catch (Throwable ignored) {} if (entrada != null) entrada.release(); try { if (mux != null) mux.release(); } catch (Throwable ignored) {}
    }
}
