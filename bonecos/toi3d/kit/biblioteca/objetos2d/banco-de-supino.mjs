// banco de supino visto de lado; pes em y=0, centro em x=0; h = altura do assento, w = comprimento
import {T,f,m,r,grupo} from '../base/desenho.mjs';
export default ({w=330,h=96,...o}={})=>grupo(o,f(`M${-w/2+34} ${-h+20}h22V-12h-22zM${w/2-56} ${-h+20}h22V-12h-22z`,'#4a5a4c')+f(`M${-w/2+10} -14h70v14h-70zM${w/2-80} -14h70v14h-70z`,'#4a5a4c')+r(`M${-w/2+56} ${-h*.42}H${w/2-56}`,T,17)+r(`M${-w/2+56} ${-h*.42}H${w/2-56}`,'#5f7262',8)
 +f(`M${-w/2+12} ${-h}H${w/2-12}Q${w/2} ${-h} ${w/2} ${-h+13}Q${w/2} ${-h+27} ${w/2-12} ${-h+27}H${-w/2+12}Q${-w/2} ${-h+27} ${-w/2} ${-h+13}Q${-w/2} ${-h} ${-w/2+12} ${-h}Z`,'#c9283f')+m(`M${-w/2+4} ${-h+18}H${w/2-4}V${-h+25}H${-w/2+4}Z`,'#7d1838')+r(`M${-w/2+20} ${-h+8}H${w/2-20}`,'#f0606a',4));
