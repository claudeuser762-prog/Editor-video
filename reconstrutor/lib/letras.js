/* Sobe o leitor do Tesseract com os dados de letras desta pasta, que ficam em .json. */
{const real=self.fetch.bind(self);self.fetch=async(u,o)=>{const m=/([a-z]{3})\.traineddata$/.exec(String(u));if(!m)return real(u,o);const r=await real(new URL(m[1]+'.json',self.location.href));if(!r.ok)return r;const t=atob((await r.json()).dados),d=new Uint8Array(t.length);for(let i=0;i<t.length;i++)d[i]=t.charCodeAt(i);return new Response(d)}}
importScripts('tesseract-worker.js');
