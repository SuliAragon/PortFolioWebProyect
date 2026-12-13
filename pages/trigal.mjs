import {img, faq, choices, action} from './ui.mjs'
export default {
 html:`<header><div><a href="#reloj">El obrador</a>　<a href="#mesa">Calcular raciones</a></div><b class="logo">✺ Trigal</b><a href="#horno">Encargar pan ↓</a></header>
<section class="morning wrap"><div><small>Obrador de barrio</small><h1>Pan recién<br><i>hecho.</i></h1><p>Agua, harina, sal y dieciocho horas. El tiempo es nuestro cuarto ingrediente.</p></div>${img('bread','Panes de masa madre')}<strong>2 hornadas<br>cada día</strong></section>
<p class="center" style="max-width:none;padding:18px;border-block:2px dotted;font:italic 20px Fraunces">Trigo de León　 ·　 Fermentación lenta　 ·　 Horno de piedra</p>
<section id="horno" class="pad"><div class="between"><h2>¿A qué hora pasas?</h2>${choices('batch','08:00|12:30')}</div>
<p id="fresh"></p><div class="three">${['loaf','bread','bun'].map((x,i)=>`<article>${img(x)}<small>${['700 g · Trigo','900 g · Centeno','120 g · Canela'][i]}</small><h3>${['Pan de pueblo','Hogaza oscura','Espiral dulce'][i]}</h3><div class="between"><b>${['4,50','5,00','2,40'][i]} €</b><div class="row"><button aria-label="Quitar">−</button><output>0</output><button aria-label="Añadir">+</button></div></div></article>`).join('')}</div>
<div class="between slip"><label>Día de recogida <input type="date" id="pickup" required></label><span id="order"></span>${action('Apartar para recoger')}</div></section>
<div class="cols pad"><h2>Del obrador<br>a tu mesa</h2><div>${faq(['¿Cómo guardo la hogaza?','En una bolsa de tela con el corte hacia abajo. Si no vas a terminarla, congélala en rebanadas.'],['¿Hay pan los lunes?','El lunes descansa el horno. Abrimos de martes a domingo hasta las tres.'],['¿Qué lleva la espiral?','Mantequilla, leche, huevo, trigo y una vuelta de canela con azúcar moreno.'])}</div></div>`,
 css:`body{--display:Fraunces;--weight:500;--button:#a73d16;--text:white}header{display:flex;align-items:center;justify-content:space-between;margin:0 5%;padding:20px 0;border-bottom:2px solid;font-size:15px}.logo{font-size:clamp(34px,5vw,86px);font-style:italic}
.morning{display:grid;grid-template-columns:55% 45%;align-items:center;position:relative;padding-block:4vw}.morning img{height:64svh;border-radius:48% 48% 4% 4%}.morning p{max-width:32ch;margin-top:30px}.morning strong{position:absolute;left:49%;bottom:16%;background:var(--accent);color:white;transform:rotate(-12deg);border-radius:50%;padding:2em 1em;text-align:center}
#horno{background:#fffcf3}article{padding:14px 0}article img{aspect-ratio:1.55;border-radius:50% 50% 12px 12px;margin:18px 0}article button{border:1px solid;border-radius:50%;width:40px;height:40px;font-size:24px}.slip{margin-top:30px;border-block:2px dashed;padding:26px 0}
.ticket{background:#fffcf3;border-block:6px dashed;transform:rotate(-1deg)}.ticket p{font:18px/1.8 monospace}#pickup{display:block;margin-top:8px}@media(max-width:800px){header div{display:none}.morning{grid-template-columns:1fr;gap:20px;padding-block:36px}.morning img{height:38svh}.morning strong{left:auto;right:14px;bottom:32%}#fresh{margin-top:20px}}`,
 init(){
const batches=[[0,0,0],[0,0,0]]
const names=all('article h3').map(h=>h.textContent)
function bake(){
 const b=index('batch'),q=batches[b]
 $('#fresh').textContent=b?'Segunda hornada · Empieza la tanda dulce. Recoge antes de las 15:00.':'Primera hornada · Solo hogazas. Recoge antes de las 12:30.'
 all('article').forEach((el,i)=>{el.hidden=!b&&i===2;el.querySelector('output').value=q[i];el.querySelector('button').disabled=!q[i]})
 $('#order').textContent=q.reduce((a,b)=>a+b,0)+' piezas · '+eur(q[0]*4.5+q[1]*5+q[2]*2.4)
 $('#save').disabled=!q.some(Boolean)
}
all('article button').forEach((btn,i)=>btn.onclick=()=>{batches[index('batch')][Math.floor(i/2)]+=i%2?1:-1;bake()})
watch(bake)
calendar('pickup',[1])
$('#save').onclick=()=>{
 if(!$('#pickup').reportValidity())return
 finish('Vale de recogida',selected('batch')+' · '+$('#pickup').value+'\n'+batches[index('batch')].map((n,i)=>n?n+' × '+names[i]:'').join('\n')+'\n'+$('#order').textContent)
}
 }
}
