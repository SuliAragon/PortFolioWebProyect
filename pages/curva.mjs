import {img, choices, range, action} from './ui.mjs'
export default {
 html:`<header class="between"><b class="logo">↱ Curva</b><a href="#calendario">Calendario</a><a href="#bono">Prácticas</a></header>
<section class="pad cols"><div><small>Autoescuela / Albacete</small><h1>Ponte<br>a prueba.</h1><p>¿Reconoces estas señales? Tres preguntas para calentar motores.</p></div><article class="stack"><progress value="1" max="3"></progress><div id="sign"></div><h3></h3><div id="answers"></div><p role="status"></p>${action('Siguiente →','next')}</article></section>
<div class="cols" id="bono">${img('drive','Interior de un coche')}<div class="pad stack"><h2>Plan de prácticas</h2>${choices('type','Manual|Automático|Reciclaje')}${range('num','Clases de 45 minutos',1,30,10)}${action('')}</div></div>`,
 css:`body{--radius:10px}header{padding:24px 5%}section.pad{padding-top:2vw}h1{font-weight:700;font-size:9vw;margin:18px 0}article{padding:3vw;background:#fff9ee;border:3px solid;border-radius:26px;box-shadow:10px 10px}progress{width:100%;accent-color:var(--ink)}#sign{margin:auto;display:grid;place-items:center;background:white;border:10px solid #d62e27;border-radius:50%;width:114px;height:114px;font:bold 45px Arial}h3{margin:0}#answers button{display:block;width:100%;border:1px solid;padding:9px;margin-top:8px;border-radius:8px}#answers button:disabled{opacity:1}#bono{background:#ffdf8a}img{height:62vh}@media(max-width:800px){h1{font-size:15vw}article{padding:24px}img{height:30vh}}`,
 init(){
let n=0,score=0
const questions=[['50','¿Qué indica el círculo rojo?','Velocidad máxima|Velocidad mínima',0],['P','¿Qué significa esta señal azul?','Paso de peatones|Estacionamiento',1],['→','¿Qué indica esta flecha azul circular?','Sentido obligatorio|Fin de autopista',0]]
function quiz(){
 const [symbol,q,opts,answer]=questions[n]
 $('progress').value=n+1
 $('#sign').textContent=symbol
 $('#sign').style.cssText=n?'background:#1642ad;color:white;border:4px solid white;border-radius:'+(n===1?'4px':'50%'):''
 $('h3').textContent=q
 $('#answers').replaceChildren()
 $('#next').hidden=true
 $('[role=status]').textContent=''
 opts.split('|').forEach((x,i)=>{
 const b=document.createElement('button')
 b.textContent=x
 b.onclick=()=>{
 if(i===answer)score++
 all('#answers button').forEach((el,j)=>{el.disabled=true;if(j===answer)el.style.background='#caf0ab'})
 $('[role=status]').textContent=(i===answer?'¡Correcto! ':'Revisa la opción en verde. ')+score+' de '+(n+1)+' aciertos'
 $('#next').hidden=false
 $('#next').textContent=n===2?'Repetir test':'Siguiente →'
 }
 $('#answers').append(b)
 })
}
$('#next').onclick=()=>{n=(n+1)%3;if(!n)score=0;quiz()}
quiz()
watch(()=>$('#save').textContent='Distribuir clases · '+eur([32,36,30][index('type')]*value('num')))
save('Bono de prácticas',()=>selected('type')+' · '+value('num')+' clases, tasas aparte\n'+$('#save').textContent)
 }
}
