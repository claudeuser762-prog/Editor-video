package ai.nexus.estudio;

import android.content.Context;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import java.io.*;
import java.util.*;

/** Serve a interface e os projetos ao WebView sem internet: https://nexus.local/ */
final class Arquivos {
    static final String CASA = "nexus.local";

    static File pasta(Context c) { File f = new File(c.getFilesDir(), "projetos"); f.mkdirs(); return f; }

    /** Só aceita caminhos dentro da pasta de projetos. */
    static File resolve(Context c, String rel) throws IOException {
        File base = pasta(c).getCanonicalFile(), f = new File(base, rel).getCanonicalFile();
        if (!f.getPath().startsWith(base.getPath() + File.separator)) throw new IOException("caminho inválido");
        return f;
    }

    static void apaga(File f) { File[] fs = f.listFiles(); if (fs != null) for (File x : fs) apaga(x); f.delete(); }

    static void passa(InputStream i, OutputStream o) throws IOException { byte[] b = new byte[1 << 16]; int n; while ((n = i.read(b)) > 0) o.write(b, 0, n); }

    private static String tipo(String n) {
        String e = n.substring(n.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
        switch (e) {
            case "html": return "text/html"; case "js": return "text/javascript"; case "css": return "text/css"; case "json": return "application/json"; case "woff2": return "font/woff2";
            case "png": return "image/png"; case "jpg": case "jpeg": return "image/jpeg"; case "webp": return "image/webp"; case "wav": return "audio/wav"; case "mp4": return "video/mp4"; case "webm": return "video/webm";
            default: return "application/octet-stream";
        }
    }

    static WebResourceResponse responde(Context c, WebResourceRequest r) {
        Map<String, String> cab = new HashMap<>(); cab.put("Cache-Control", "no-store");
        try {
            if (!CASA.equals(r.getUrl().getHost())) throw new FileNotFoundException();
            String p = r.getUrl().getPath(); if (p == null || p.equals("/")) p = "/index.html";
            InputStream in = p.startsWith("/d/") ? new FileInputStream(resolve(c, p.substring(3))) : c.getAssets().open(p.substring(1));
            return new WebResourceResponse(tipo(p), tipo(p).startsWith("text") || p.endsWith("json") ? "utf-8" : null, 200, "OK", cab, in);
        } catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", cab, new ByteArrayInputStream(new byte[0])); }
    }
}
