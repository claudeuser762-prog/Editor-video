#!/usr/bin/env python3
"""Abre o Reconstrutor no próprio computador e deixa colar links (YouTube, Instagram, TikTok): python3 servidor.py
Precisa do yt-dlp e do ffmpeg instalados. Só atende este computador. Baixe só o que você tem direito de usar."""
import http.server, json, os, re, subprocess, sys, tempfile, urllib.parse
AQUI = os.path.dirname(os.path.abspath(__file__)); PORTA = 8765
SITES = re.compile(r'^https://([\w-]+\.)*(youtube\.com|youtu\.be|instagram\.com|tiktok\.com)/', re.I)

class S(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=AQUI, **k)
    def erro(s, n, t):
        b = json.dumps({'erro': t}, ensure_ascii=False).encode(); s.send_response(n); s.send_header('Content-Type', 'application/json; charset=utf-8'); s.send_header('Content-Length', str(len(b))); s.end_headers(); s.wfile.write(b)
    def do_GET(s):
        u = urllib.parse.urlparse(s.path)
        if u.path != '/api/baixa': return super().do_GET()
        # só a própria página pode pedir: outro site aberto no navegador, não
        if s.headers.get('Host') not in (f'127.0.0.1:{PORTA}', f'localhost:{PORTA}') or s.headers.get('X-Reconstrutor') != '1': return s.erro(403, 'Pedido recusado.')
        link = urllib.parse.parse_qs(u.query).get('url', [''])[0]
        if not SITES.match(link): return s.erro(400, 'Use um link https do YouTube, Instagram ou TikTok.')
        with tempfile.TemporaryDirectory() as d:
            try: r = subprocess.run(['yt-dlp', '--no-playlist', '-f', 'bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[ext=mp4]/bv*+ba/b', '--merge-output-format', 'mp4', '--print', 'after_move:%(title)s\t%(uploader)s', '-o', os.path.join(d, 'v.%(ext)s'), '--', link], capture_output=True, text=True, timeout=1800)
            except FileNotFoundError: return s.erro(500, 'Falta instalar o yt-dlp neste computador.')
            except subprocess.TimeoutExpired: return s.erro(504, 'O download demorou demais.')
            arq = [f for f in os.listdir(d) if f.startswith('v.')]
            if r.returncode or not arq: return s.erro(502, 'O site não liberou o vídeo: ' + (r.stderr.strip().splitlines() or ['sem detalhes'])[-1][:300])
            t, _, a = (r.stdout.strip().splitlines() or [''])[-1].partition('\t'); p = os.path.join(d, arq[0])
            s.send_response(200); s.send_header('Content-Type', 'video/webm' if p.endswith('webm') else 'video/mp4'); s.send_header('Content-Length', str(os.path.getsize(p))); s.send_header('X-Titulo', urllib.parse.quote(t)); s.send_header('X-Autor', urllib.parse.quote(a)); s.end_headers()
            with open(p, 'rb') as f:
                while (b := f.read(1 << 20)): s.wfile.write(b)

if __name__ == '__main__':
    S.extensions_map['.wasm'] = 'application/wasm'
    print(f'Abra no Chrome: http://localhost:{PORTA}  (Ctrl+C para parar)')
    http.server.ThreadingHTTPServer(('127.0.0.1', PORTA), S).serve_forever()
