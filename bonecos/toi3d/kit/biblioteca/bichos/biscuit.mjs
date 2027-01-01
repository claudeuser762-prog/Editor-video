// BISCUIT: cachorrinho caramelo de orelha caida e coleira vermelha. o={rabo:graus, lingua:0|1, olho:'aberto'|'feliz', anda:t, senta:0|1, cab:graus}. chao em y=150; virado para a direita
import {T,L,f,m,r,corta,bola,tubo,grupo,flor,mao,PRETO,pele1} from '../base/desenho.mjs';
const C=['#d98f4a','#96544a','#f4bd7a'],B='#fff1da';
export default (o={})=>{const w=o.anda!=null?Math.sin(o.anda*13)*20:0,pe=(x,g,c)=>`<g transform="rotate(${g} ${x} 60)">`+r(`M${x} 62V136`,T,43)+r(`M${x} 62V136`,c,33.6)+f(`M${x-19} 150Q${x-22} 124 ${x} 124Q${x+30} 126 ${x+28} 150Z`,B,4.2)+'</g>',CO='M-128 30C-134 -26 -96 -46 -40 -44H60C104 -42 118 0 112 46C104 90 60 98 0 96C-70 98 -120 88 -128 30Z';
 return grupo(o,`<g transform="rotate(${o.rabo??0} -112 -4)">`+r('M-112 0Q-166 -34 -158 -88',T,31)+r('M-112 0Q-166 -34 -158 -88',C[0],21.6)+m(bola(-158,-90,10),B)+'</g>'+pe(-66,-w,C[1])+pe(78,w,C[1])
 +f(CO,C[0])+corta(CO,m('M-140 60Q0 128 130 56V130H-140Z',B)+m('M-140 -40H-92C-118 0 -112 60 -60 110H-140Z',C[1],'opacity=".7"')+m(bola(-20,-26,38,26),C[1],'opacity=".55"'))+pe(-92,w,C[0])+pe(52,-w,C[0])
 +`<g transform="rotate(${o.cab??0} 88 -20)">`+r('M62 -6Q92 26 124 0',T,25)+r('M62 -6Q92 26 124 0','#e2452f',16)+f(bola(100,26,13),'#ffc233',4)
 +f('M28 -92C26 -148 70 -170 116 -168C166 -166 194 -140 196 -104C226 -102 238 -84 232 -62C224 -36 186 -22 140 -20C76 -14 30 -34 28 -92Z',C[0])+m('M120 -164C166 -164 192 -138 193 -104C222 -102 234 -84 229 -64C222 -40 186 -26 142 -24C118 -48 108 -120 120 -164Z',B)
 +f('M206 -110Q230 -114 238 -98Q234 -80 216 -84Q200 -92 206 -110Z','#2c1430',3)+(o.olho=='feliz'?r('M130 -100q14 -18 30 0',T,7):f(bola(146,-104,13,16),'#2c046a',2)+m(bola(141,-110,5)+bola(150,-98,3),'#fff'))+(o.lingua!==0?f('M178 -40Q176 2 194 2Q210 0 202 -46Z','#ff8fa8',4)+r('M190 -38V-14','#d9546a',3):'')+r('M150 -46Q184 -34 216 -62',T,5)
 +f('M52 -154C10 -168 -22 -120 -10 -62C-4 -34 26 -30 40 -56C54 -84 78 -120 84 -150Z',C[1])+'</g>')};
