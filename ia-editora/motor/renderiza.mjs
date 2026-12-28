// node renderiza.mjs linha.json saida.mp4 [escala] [pastaDeMidia]   ou   --quadros 10,50 pasta
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {existsSync, mkdirSync, readFileSync} from 'node:fs';
import {cpus} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const [linha, saida, escala = '1', midia] = process.argv.slice(2);
const quadros = process.env.QUADROS?.split(',').map(Number);
const inputProps = JSON.parse(readFileSync(linha, 'utf8'));
const vazio = path.join(aqui, 'publico'); mkdirSync(vazio, {recursive: true});
const serveUrl = await bundle({entryPoint: path.join(aqui, 'src/index.jsx'), publicDir: midia || vazio});
const browserExecutable = [process.env.IA_CHROME, '/opt/pw-browsers/chromium_headless_shell'].find((p) => p && existsSync(p)) || null;
const comum = {serveUrl, inputProps, browserExecutable, chromiumOptions: {gl: 'swangle'}, logLevel: 'error'};
const composition = await selectComposition({...comum, id: 'video'});
if (quadros) {
  mkdirSync(saida, {recursive: true});
  for (const q of quadros) await renderStill({...comum, composition, frame: q, scale: +escala, output: path.join(saida, `${String(q).padStart(5, '0')}.png`)});
} else {
  let ult = -1;
  await renderMedia({...comum, composition, codec: 'h264', muted: true, scale: +escala, crf: 17, imageFormat: 'jpeg', jpegQuality: 92,
    concurrency: cpus().length, outputLocation: saida,
    onProgress: ({progress}) => { const p = Math.floor(progress * 10); if (p > ult) { ult = p; console.log(`render ${p * 10}%`); } }});
}
