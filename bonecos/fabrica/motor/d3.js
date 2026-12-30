const loc=(p,f)=>{const[x,y]=scr(p),k=esc(p);c.save();c.translate(x,y);c.scale(k,k);f();c.restore()};
/* ---------- quadro ---------- */
const HUD=(dia,u,novo)=>{const n=dia[0],f=typeof dia[1]=='number'?'YES × '+Math.floor(dia[1]+(dia[2]||0)*u).toLocaleString('en-US'):dia[1],k=novo?back(.22,.5,u):1;if(novo&&u<.22)return;c.save();c.translate(46,62);c.scale(k,k);c.font='900 38px Poppins,Montserrat,Inter,Arial';const w1=c.measureText(n).width+56;c.font='900 31px Poppins,Montserrat,Inter,Arial';const w2=c.measureText(f).width+50;const p=new Path2D();p.roundRect(0,-34,w1+w2,68,34);linha(p,13);c.fillStyle='#f0b02e';c.fill(p);const q=new Path2D();q.roundRect(0,-34,w1,68,34);c.fillStyle='#fff';c.fill(q);txt(n,w1/2,3,38,NV);txt(f,w1+w2/2-4,3,31,NV);c.restore()};
let roll=0;
function cena(P0,u,d,t,op={}){TT=t;idade(P0.ano||0);const ambN=P0.ambf?P0.ambf(u,d):P0.amb||P0.set,A=AMB[ambN],esc0=/^(noite|telhado|sonho|mar|campoN)/.test(ambN);
 for(const n in SET)SET[n].visible=n===P0.set;for(const n in OBJ)OBJ[n].visible=false;OBJ.mesa.visible=!!P0.mesa;OBJ.mureta.visible=!!P0.mureta;OBJ.mureta.position.z=1.1;
 macP.visible=porP.visible=janP.visible=true;janB.visible=false;janP.position.set(0,0,0);janP.scale.setScalar(1);janP.rotation.z=0;if(P0.jb){janP.visible=false;janB.visible=true}
 const mp=ambN==='noite'?TN:TD;if(ceuC.map!==mp){ceuC.map=mp;ceuC.needsUpdate=true}if(ceuJ.map!==mp){ceuJ.map=mp;ceuJ.needsUpdate=true}
 sun.color.set(A.s[0]);sun.intensity=A.s[1]*(P0.luz?1.12:1);sun.position.set(...A.s.slice(2));hemi.color.set(A.h[0]);hemi.groundColor.set(A.h[1]);hemi.intensity=A.h[2];const fog=A.f?new THREE.Fog(...A.f):null;
 const q=u/d,E=P0.faz(u,d,t);const[fv,x,y,z,ax,ay]=P0.cam(q);cam.fov=fv;cam.position.set(x,y,z);cam.lookAt(ax,ay,0);roll=P0.roll?P0.roll(u,d):0;if(roll)cam.rotateZ(roll);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
 if(E.casa!=null){for(let i=1;i<5;i++)CASA[i].visible=E.casa>=i;CASA.jan.emissiveIntensity=E.luzJ||0}terra.rotation.set(1.25,2.2+(E.terra||t)*.05,.2);
 for(const n in E.o||{}){const o=OBJ[n],v=E.o[n];o.visible=true;o.position.set(v[0],v[1],v[2]);o.rotation.set(0,v[4]||0,v[3]||0);o.updateMatrixWorld(true)}
 sombra.forEach((m,i)=>{const g=E.g[i];m.visible=!!g&&g.somb;if(m.visible){const h=g.larg*2;m.scale.set(h,g.o.q===Q.bia?.62:1,h);m.position.set(g.pos.x,g.o.q===Q.bia?.65:1.08,g.pos.z)}});
 const tr=E.treme||0,sx=sn(t*61)*tr,sy=Math.cos(t*73)*tr;
 c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;if(A.ceu)A.ceu(t);else{c.fillStyle='#2b2350';c.fillRect(0,0,W,H)}
 S.fog=fog;cam.layers.set(0);R.setClearColor(0,0);R.render(S,cam);const bl=P0.blur||0;c.filter=bl?`blur(${bl*K}px)`:'none';const mg=6+bl*2+tr;c.drawImage(R.domElement,-mg+sx,-mg*.5625+sy,W+mg*2,H+mg*1.125);c.filter='none';
 if(!esc0){const g=c.createRadialGradient(W*.45,H*.4,20,W*.45,H*.4,W*.55);g.addColorStop(0,`rgba(255,214,150,${P0.luz?.42:.24})`);g.addColorStop(1,'rgba(255,214,150,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}
 c.save();c.translate(sx,sy);S.fog=null;
 const o1=()=>{if(E.o){cam.layers.set(1);R.render(S,cam);c.drawImage(R.domElement,0,0,W,H);if(E.pas)passageiros(t,0)}};
 if(E.pre)E.pre();if(!E.topo)o1();
 for(const g of E.g)if(g.somb&&!g.pos.y){const[X,Y]=scr(g.pos),k=esc(g.pos)*100;c.fillStyle='rgba(30,15,50,.32)';c.beginPath();c.ellipse(X,Y,g.larg*k,g.larg*k*.14,0,0,7);c.fill()}
 const des=g=>{const[X,Y]=scr(g.pos),k=esc(g.pos);c.save();c.translate(X,Y);c.rotate(roll+(g.o.rot||0));c.scale(k,k);g.fn(t,g.o);c.restore()};
 if(E.topo){const g=E.g[0],e={...g.o,E:{...g.o.E},D:{...g.o.D}};o1();des(g)}else for(const g of[...E.g].sort((a,b)=>a.pos.z-b.pos.z))des(g);
 if(E.extra)E.extra();
 if(P0.mesa||P0.mureta){cam.layers.set(2);R.render(S,cam);c.drawImage(R.domElement,0,0,W,H)}if(E.frente)E.frente();
 c.restore();
 if(ambN==='noite'){c.fillStyle='rgba(40,36,100,.1)';c.fillRect(0,0,W,H)}
 {const g=c.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,W*.68);g.addColorStop(0,'rgba(40,10,60,0)');g.addColorStop(1,`rgba(40,10,60,${.38+(P0.esc||0)})`);c.fillStyle=g;c.fillRect(0,0,W,H)}
 if(E.pos)E.pos();if(E.flash>.02){c.fillStyle=`rgba(255,255,255,${E.flash})`;c.fillRect(0,0,W,H)}return E}
const idx=TP.sh.map((s,i)=>i);
window.quadro=t=>{let i=0;while(i<TP.sh.length-1&&t>=TP.sh[i+1].t-1e-6)i++;const s=TP.sh[i],P0=D[s.id],u=t-s.t;SH=s;cena(P0,u,s.d,t);const a=i?D[TP.sh[i-1].id].dia:null;if(P0.dia)HUD(P0.dia,u,!a||a[0]!==P0.dia[0]);return cv.toDataURL('image/jpeg',.93)};
