/* Remover ruído de fundo com IA (RNNoise, Apache-2.0, compilado pelo projeto Jitsi) dentro de um AudioWorklet */
import criaRNN from './rnnoise-sync.js';
const F = 480;
class RemoveRuido extends AudioWorkletProcessor {
  constructor() {
    super();
    this.m = criaRNN();
    this.ptr = this.m._malloc(F * 4);
    this.ch = [];
    this.on = 1;
    this.ok = sampleRate === 48000;
    this.port.onmessage = e => { if (e.data && 'on' in e.data) this.on = e.data.on ? 1 : 0; };
    this.port.postMessage({ pronto: 1, sr: sampleRate });
  }
  canal(i) {
    if (!this.ch[i]) this.ch[i] = { st: this.m._rnnoise_create(), inb: new Float32Array(F), n: 0, out: new Float32Array(F * 4), w: 0, r: 0 };
    return this.ch[i];
  }
  process(inputs, outputs) {
    const inp = inputs[0], out = outputs[0];
    if (!inp || !inp.length) return true;
    for (let c = 0; c < out.length; c++) {
      const xs = inp[Math.min(c, inp.length - 1)], ys = out[c];
      if (!this.on || !this.ok) { ys.set(xs); continue; }
      const C = this.canal(c), R = F * 4;
      for (let k = 0; k < xs.length; k++) {
        C.inb[C.n++] = xs[k];
        if (C.n === F) {
          const h = this.m.HEAPF32, o = this.ptr >> 2;
          for (let j = 0; j < F; j++) h[o + j] = C.inb[j] * 32768;
          this.m._rnnoise_process_frame(C.st, this.ptr, this.ptr);
          const h2 = this.m.HEAPF32;
          for (let j = 0; j < F; j++) { C.out[C.w % R] = h2[o + j] / 32768; C.w++; }
          C.n = 0;
        }
        ys[k] = C.w > C.r ? C.out[(C.r++) % R] : 0;
      }
    }
    return true;
  }
}
registerProcessor('ev-remove-ruido', RemoveRuido);
