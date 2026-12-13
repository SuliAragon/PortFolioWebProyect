import {img, choices, action, photo} from './ui.mjs'
export default {
 html:`${photo('auto',`<nav><b class="logo">/// ÁPEX</b><a href="#puestos">El taller</a><a href="#boxes">Especialidades</a><a href="#cita" class="cta">Cita en taller ↗</a></nav><section class="pad"><small>Madrid　 +　 Villaverde</small><h1>Tu coche.<br><em>Nuestro box.</em></h1></section>`)}
<div class="three" id="boxes">${['Diagnosis','Aceite y filtros','Frenos'].map((n,i)=>`<button><small>BOX 0${i+1}　↗</small><h3>${n}</h3>${[49,89,45][i]} €</button>`).join('')}</div>
<section class="cols pad" id="cita">${img('motor','Revisión en taller')}<form class="stack"><small>01 / Entrada de vehículo</small><h2 id="service"></h2><p id="work"></p><label>Modelo <input required placeholder="Marca y modelo" maxlength="60"></label><label>Fecha <input required id="day" type="date"></label>${choices('hour','09:00|12:00|17:00')}${action('Preparar parte →')}</form></section>`,
 css:`body{--display:'Barlow Condensed';--radius:0;--button:var(--accent);--text:#121212}.cover{background-position:center 55%}nav{background:linear-gradient(#0009,transparent)}h1,.logo,h3,h2{font-style:italic;text-transform:uppercase}h1{font-size:clamp(64px,10vw,194px);line-height:.85}em,.logo{color:var(--accent)}#boxes{gap:0}#boxes button{text-align:left;padding:3vw 5vw;border:1px solid #444}#boxes button[aria-pressed=true]{background:var(--accent);color:black}#cita img{height:60vh}h2{margin:0}input{display:block;width:100%;margin-top:5px;color-scheme:dark}@media(max-width:800px){nav a:first-of-type{display:none}#boxes button{padding:18px 5%}#boxes h3{display:inline;margin:0 12px}.cover section{padding-block:15vh}#cita img{height:30vh}}`,
 init(){
const boxes=all('#boxes button')
boxes.forEach((b,i)=>b.onclick=()=>{
 boxes.forEach(el=>el.ariaPressed=String(el===b))
 $('#service').textContent=b.querySelector('h3').textContent
 $('#work').textContent=['Lectura electrónica e informe · 45 min','Sustitución de aceite y filtro · 60 min','Inspección de discos y pastillas · 30 min'][i]
 $('#cita').scrollIntoView()
})
$('#service').textContent='Diagnosis'
$('#work').textContent='Lectura electrónica e informe · 45 min'
boxes[0].ariaPressed='true'
calendar('day',[0,6])
$('form').onsubmit=e=>{e.preventDefault();finish('Entrada al taller',$('#service').textContent+' · '+$('form input').value+'\n'+$('#day').value+' '+selected('hour'))}
 }
}
