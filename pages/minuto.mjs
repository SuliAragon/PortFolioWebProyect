import {img, choices, action} from './ui.mjs'
export default {
 html:`<nav><b class="logo">minuto.</b><span id="time"></span><a href="#serie">Serie 01</a><a href="#detail">Ficha técnica</a></nav>
<section class="cols wrap"><figure><div id="strap"></div><div id="clock"><i></i><i></i><i></i><b>minuto.</b></div></figure><article class="stack"><small>Serie 01　 /　 Cuarzo</small><h1>Tu hora.</h1><p>Una caja de 38 mm, tres acabados y una correa que puedes cambiar sin herramientas.</p>${choices('face','Nieve|Grafito|Acero')}${choices('band','Cognac|Negro|Bosque')}${action('')}</article></section>
<div class="cols pad" id="detail">${img('watch','Modelos de reloj')}<div><h2>En detalle</h2><dl id="spec"><dt>Movimiento</dt><dd>Cuarzo</dd><dt>Caja</dt><dd>Acero · Ø 38 mm</dd><dt>Cristal</dt><dd>Mineral</dd><dt>Correa</dt><dd>18 mm · Pasador rápido</dd><dt>Muñeca</dt><dd>14 a 21 cm</dd></dl></div></div>`,
 css:`#spec{display:grid;grid-template-columns:auto 1fr;font:14px monospace}#spec>*{margin:0;padding:16px 0;border-bottom:1px dotted}#spec dd{text-align:right}
body{--paper:#f6f5f2;--radius:4px}#time{font:16px monospace}figure{position:relative;display:grid;place-items:center;height:75vh;background:#e6e3df;overflow:hidden}#strap{position:absolute;height:100%;width:30%;border-inline:4px double #fff4;box-shadow:8px 8px 22px #0003;transition:.3s}#clock{position:relative;width:min(64%,43vh);aspect-ratio:1;border:10px solid #b5b4b1;border-radius:50%;box-shadow:inset 4px 6px 12px #0002,16px 20px 24px #0004;transition:background .3s}i{position:absolute;bottom:50%;left:50%;height:28%;border:3px solid;transform-origin:bottom}i+i{height:40%;border-width:2px}i:last-of-type{border:1px solid tomato;height:45%}#clock b{position:absolute;top:65%;width:100%;text-align:center;font-size:12px}#clock span{position:absolute;inset:4%;text-align:center;font-size:10px}#detail{margin-top:5vw;background:#eee}h1{font-size:7vw}@media(max-width:800px){figure{height:42vh}#clock{width:min(65%,36vh)}h1{font-size:14vw}}`,
 init(){
for(let i=0;i<12;i++){
 const mark=document.createElement('span')
 mark.textContent='┃';mark.style.transform='rotate('+i*30+'deg)';$('#clock').append(mark)
}
function tick(){
 const timeZone=$('#clock').dataset.zone
 const stamp=new Date().toLocaleTimeString('es',{timeZone,hourCycle:'h23'})
 const [h,m,s]=stamp.split(':').map(Number)
 $('#time').textContent=stamp
 all('i').forEach((el,i)=>el.style.transform='rotate('+[h*30+m/2,m*6,s*6][i]+'deg)')
}
tick();setInterval(tick,1000)
watch(()=>{
 const i=index('face')
 $('#clock').style.background=['white','#222','#bfc4c6'][i]
 $('#clock').style.color=i===1?'white':'black'
 $('#strap').style.background=['#945121','#282728','#27493d'][index('band')]
 $('#save').textContent='Ver referencia · '+eur([98,115,130][i])
})
save('Serie 01',()=>selected('face')+' / '+selected('band')+' · '+$('#save').textContent)
 }
}
