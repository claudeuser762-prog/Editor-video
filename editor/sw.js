/* Editor de Vídeo: funciona offline depois da primeira visita.
   A página é buscada na rede primeiro (para receber atualizações); os arquivos pequenos ficam em cache.
   Os modelos grandes de IA (.wav) não entram aqui: o editor já os guarda no aparelho (IndexedDB). */
const C='editor-v4';
/* isolamento de origem: o editor pode usar vários núcleos na IA do aparelho (voz, legendas, remover fundo) */
const coi=res=>{if(!res||res.type==='opaque'||res.status===0)return res;const h=new Headers(res.headers);h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','credentialless');h.set('Cross-Origin-Resource-Policy','same-origin');return new Response(res.body,{status:res.status,statusText:res.statusText,headers:h})};
const BASE=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(/\.wav$/.test(u.pathname))return;
 if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')){e.respondWith(fetch(r).then(res=>{const cl=res.clone();caches.open(C).then(c=>c.put(r,cl));return coi(res)}).catch(()=>caches.match(r).then(x=>x||caches.match('index.html')).then(coi)));return}
 e.respondWith(caches.match(r).then(x=>x?coi(x):fetch(r).then(res=>{if(res.ok&&res.status===200){const cl=res.clone();caches.open(C).then(c=>c.put(r,cl))}return coi(res)})))});
