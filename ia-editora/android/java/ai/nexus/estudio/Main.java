package ai.nexus.estudio;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.*;
import android.net.Uri;
import android.os.*;
import android.provider.MediaStore;
import android.speech.tts.*;
import android.util.Base64;
import android.view.*;
import android.webkit.*;
import android.window.OnBackInvokedDispatcher;
import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import org.json.*;

public class Main extends Activity {
    WebView web;
    private TextToSpeech tts;
    private volatile int ttsEstado = 1; // 1 = iniciando, 0 = pronto, -1 = sem voz
    private volatile Render render;
    private ValueCallback<Uri[]> escolha;
    private final Map<String, List<int[]>> marcas = new ConcurrentHashMap<>();
    private final Map<String, Integer> taxas = new ConcurrentHashMap<>();
    private final ExecutorService fundo = Executors.newSingleThreadExecutor();

    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"})
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.setBackgroundColor(0xff161512);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setAllowFileAccess(false); s.setAllowContentAccess(true);
        if ((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        web.addJavascriptInterface(new Ponte(), "Nativo");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return "blob".equals(r.getUrl().getScheme()) || "data".equals(r.getUrl().getScheme()) ? null : Arquivos.responde(Main.this, r); }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return !Arquivos.CASA.equals(r.getUrl().getHost()); }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { if (render != null) render.cancela(); recreate(); return true; }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (escolha != null) escolha.onReceiveValue(null);
                escolha = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                List<String> tipos = new ArrayList<>(); for (String t : p.getAcceptTypes()) for (String x : t.split(",")) if (x.contains("/")) tipos.add(x.trim());
                if (!tipos.isEmpty()) i.putExtra(Intent.EXTRA_MIME_TYPES, tipos.toArray(new String[0]));
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                try { startActivityForResult(i, 1); } catch (ActivityNotFoundException e) { escolha = null; return false; }
                return true;
            }
        });
        setContentView(web);
        if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::volta);
        web.loadUrl("https://" + Arquivos.CASA + "/");
        ligaVoz();
    }

    private void volta() { web.evaluateJavascript("nexus.volta()", r -> { if (!"true".equals(r)) moveTaskToBack(true); }); }
    @Override public void onBackPressed() { volta(); }

    @Override protected void onActivityResult(int req, int res, Intent d) {
        if (req != 1 || escolha == null) return;
        Uri[] us = null;
        if (res == RESULT_OK && d != null) {
            if (d.getClipData() != null) { us = new Uri[d.getClipData().getItemCount()]; for (int i = 0; i < us.length; i++) us[i] = d.getClipData().getItemAt(i).getUri(); }
            else if (d.getData() != null) us = new Uri[]{d.getData()};
        }
        escolha.onReceiveValue(us); escolha = null;
    }

    @Override protected void onDestroy() { if (render != null) render.cancela(); if (tts != null) tts.shutdown(); fundo.shutdown(); web.destroy(); super.onDestroy(); }

    void js(String fn, Object... args) {
        StringBuilder s = new StringBuilder("window.nexus&&nexus." + fn + "(");
        for (int i = 0; i < args.length; i++) { if (i > 0) s.append(','); Object a = args[i]; s.append(a instanceof String ? JSONObject.quote((String) a) : String.valueOf(a)); }
        runOnUiThread(() -> { if (!isDestroyed()) web.evaluateJavascript(s + ")", null); });
    }

    private void ligaVoz() {
        ttsEstado = 1;
        tts = new TextToSpeech(this, st -> {
            ttsEstado = st == TextToSpeech.SUCCESS ? 0 : -1;
            if (st == TextToSpeech.SUCCESS) tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) {}
                @Override public void onBeginSynthesis(String id, int taxa, int fmt, int canais) { taxas.put(id, taxa); }
                @Override public void onRangeStart(String id, int ini, int fim, int quadro) { List<int[]> m = marcas.get(id); if (m != null) synchronized (m) { m.add(new int[]{ini, quadro}); } }
                @Override public void onDone(String id) { fala(id, true, 0); }
                @Override public void onError(String id) { fala(id, false, -1); }
                @Override public void onError(String id, int c) { fala(id, false, c); }
            });
            js("vozPronta");
        });
    }

    private void fala(String id, boolean ok, int erro) {
        JSONArray a = new JSONArray(); List<int[]> m = marcas.remove(id); Integer t = taxas.remove(id);
        try { if (m != null && t != null) synchronized (m) { for (int[] x : m) a.put(new JSONArray().put(x[0]).put((double) x[1] / t)); } } catch (JSONException ignored) {}
        js("fala", id, ok, a, erro);
    }

    /** Funções que a interface chama. Só a página do próprio aplicativo é carregada neste WebView. */
    final class Ponte {
        @JavascriptInterface public String vozes(String lingua) {
            JSONArray a = new JSONArray();
            try { if (ttsEstado == 0) for (Voice v : tts.getVoices()) if (v.getLocale().getLanguage().equals(lingua) && !v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED))
                a.put(new JSONObject().put("nome", v.getName()).put("pais", v.getLocale().getCountry()).put("q", v.getQuality()).put("rede", v.isNetworkConnectionRequired())); } catch (Exception ignored) {}
            return a.toString();
        }
        @JavascriptInterface public int estadoVoz() { return ttsEstado; }
        @JavascriptInterface public void religaVoz() { runOnUiThread(() -> { if (tts != null) tts.shutdown(); ligaVoz(); }); }
        @JavascriptInterface public void instalaVoz() {
            runOnUiThread(() -> { try { startActivity(new Intent("com.android.settings.TTS_SETTINGS")); } catch (Exception e) { js("avisa", "Abra as configurações do Android e procure por conversão de texto em voz."); } });
        }
        @JavascriptInterface public void diz(String id, String texto, String lingua, String voz, float vel, String arq) {
            fundo.execute(() -> {
                try {
                    if (ttsEstado != 0) throw new IOException();
                    Locale loc = lingua.equals("pt") ? new Locale("pt", "BR") : Locale.US;
                    if (tts.setLanguage(loc) < 0) { js("fala", id, false, new JSONArray(), -9); return; }
                    if (!voz.isEmpty()) for (Voice v : tts.getVoices()) if (v.getName().equals(voz)) tts.setVoice(v);
                    tts.setSpeechRate(vel);
                    File f = Arquivos.resolve(Main.this, arq); f.getParentFile().mkdirs(); marcas.put(id, new ArrayList<>());
                    if (tts.synthesizeToFile(texto, new Bundle(), f, id) != TextToSpeech.SUCCESS) throw new IOException();
                } catch (Exception e) { fala(id, false, -1); }
            });
        }
        @JavascriptInterface public boolean escreve(String arq, String b64, boolean anexa) {
            try { File f = Arquivos.resolve(Main.this, arq); f.getParentFile().mkdirs(); try (OutputStream o = new FileOutputStream(f, anexa)) { o.write(Base64.decode(b64, Base64.DEFAULT)); } return true; } catch (Exception e) { return false; }
        }
        @JavascriptInterface public boolean copiaPasta(String de, String para) {
            try { copia(Arquivos.resolve(Main.this, de), Arquivos.resolve(Main.this, para)); return true; } catch (IOException e) { return false; }
        }
        @JavascriptInterface public void apaga(String rel) { try { Arquivos.apaga(Arquivos.resolve(Main.this, rel)); } catch (IOException ignored) {} }
        /** Apaga sobras de vídeos interrompidos: tudo que não está na lista guardada. */
        @JavascriptInterface public void arruma(String ids) {
            fundo.execute(() -> { Set<String> tem = new HashSet<>(Arrays.asList(ids.split(","))); File[] fs = Arquivos.pasta(Main.this).listFiles(); if (fs != null && render == null) for (File f : fs) if (f.getName().startsWith("v") && !tem.contains(f.getName())) Arquivos.apaga(f); });
        }
        @JavascriptInterface public void grava(String pasta, int w, int h, int total, float grao) {
            runOnUiThread(() -> { getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); if (render != null) render.cancela(); render = new Render(Main.this, pasta, w, h, total, grao); render.start(); });
        }
        @JavascriptInterface public void para() { Render r = render; if (r != null) r.cancela(); }
        @JavascriptInterface public void area(String t) { runOnUiThread(() -> ((ClipboardManager) getSystemService(CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("NEXUS", t))); }
        @JavascriptInterface public void galeria(String pasta, String nome) { fundo.execute(() -> { try { publica(pasta, nome); js("avisa", "Salvo na galeria, pasta Movies/NEXUS."); } catch (Exception e) { js("avisa", "Não consegui salvar: " + e.getMessage()); } }); }
        @JavascriptInterface public void compartilha(String pasta, String nome) {
            fundo.execute(() -> { try { Uri u = publica(pasta, nome); Intent i = new Intent(Intent.ACTION_SEND).setType("video/mp4").putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION); i.setClipData(ClipData.newRawUri("", u)); runOnUiThread(() -> startActivity(Intent.createChooser(i, "Compartilhar vídeo"))); } catch (Exception e) { js("avisa", "Não consegui compartilhar: " + e.getMessage()); } });
        }
    }

    void acabou() { runOnUiThread(() -> getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)); }

    private static void copia(File a, File b) throws IOException {
        if (a.isDirectory()) { b.mkdirs(); File[] fs = a.listFiles(); if (fs != null) for (File f : fs) copia(f, new File(b, f.getName())); return; }
        if (!a.exists()) return; b.getParentFile().mkdirs();
        try (InputStream i = new FileInputStream(a); OutputStream o = new FileOutputStream(b)) { Arquivos.passa(i, o); }
    }

    /** Copia o MP4 para a galeria uma única vez e devolve o endereço. */
    private synchronized Uri publica(String pasta, String nome) throws IOException {
        SharedPreferences sp = getSharedPreferences("galeria", 0); String ja = sp.getString(pasta, null);
        if (ja != null) try (InputStream i = getContentResolver().openInputStream(Uri.parse(ja))) { if (i != null) return Uri.parse(ja); } catch (Exception ignored) {}
        ContentValues v = new ContentValues(); v.put(MediaStore.Video.Media.DISPLAY_NAME, nome + ".mp4"); v.put(MediaStore.Video.Media.MIME_TYPE, "video/mp4"); v.put(MediaStore.Video.Media.RELATIVE_PATH, "Movies/NEXUS"); v.put(MediaStore.Video.Media.IS_PENDING, 1);
        Uri u = getContentResolver().insert(MediaStore.Video.Media.EXTERNAL_CONTENT_URI, v); if (u == null) throw new IOException("a galeria não respondeu");
        try (InputStream i = new FileInputStream(Arquivos.resolve(this, pasta + "/video.mp4")); OutputStream o = getContentResolver().openOutputStream(u)) { Arquivos.passa(i, o); } catch (IOException e) { getContentResolver().delete(u, null, null); throw e; }
        v.clear(); v.put(MediaStore.Video.Media.IS_PENDING, 0); getContentResolver().update(u, v, null, null); sp.edit().putString(pasta, u.toString()).apply(); return u;
    }
}
