import {img, choices, range, action} from './ui.mjs'
export default {
 html:`<section id="poster"><h1>NEGRO<span>®</span></h1>${img('tattoo','Tatuaje de tinta negra')}<div><small>Barcelona · Estudio privado</small><a href="#lenguajes">Estilos</a><a href="#flash">Flash disponible ↓</a></div></section>
<div class="pad" id="flash"><h2>Elige tu flash.</h2><div class="four">${['M50 5 L58 42 95 50 58 57 50 95 42 57 5 50 42 42Z','M10 50Q50 -4 90 50Q50 104 10 50ZM35 50a15 15 0 1 0 30 0a15 15 0 1 0 -30 0','M55 8A42 42 0 1 0 92 70Q28 78 55 8Z','M4 78L40 22 58 50 73 30 96 78ZM28 42L40 52 50 38'].map((d,i)=>`<button><svg viewBox="0 0 100 100"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/></svg>F — 0${i+1}</button>`).join('')}</div>
<div class="cols space"><div>${range('cm','Tamaño · cm',4,15,7)}${choices('zone','Brazo|Pierna|Espalda')}</div><div class="stack"><h3></h3>${action('Probar tinta')}</div></div>
<aside id="edition"><b>1/1</b><p>Cada flash se retira del archivo al cerrar su primera cita. Para cambiar el dibujo, reserva una sesión de diseño propio desde 150 €.</p></aside></div>`,
 css:`#edition{display:flex;align-items:center;gap:5%;border-block:3px solid;margin-top:3em;padding-block:22px}#edition b{font:900 clamp(54px,9vw,140px)/1 Barlow,sans-serif;transform:rotate(-8deg)}
body{--display:'Barlow Condensed';--radius:0}#poster{position:relative;padding:0 6vw}h1{font-size:32vw;line-height:.8;position:relative;z-index:1;mix-blend-mode:difference}h1 span{font:5vw Arial;vertical-align:top}img{margin:-7vw auto 0;width:58%;height:48vh;filter:grayscale(1)}#poster div{display:flex;justify-content:space-between;margin-top:24px;gap:12px}.four button{border:1px solid;padding:18px}.four button[aria-pressed=true]{background:white;color:black}svg{width:70%;margin:auto auto 18px;transition:width .2s}h3{margin:0}`,
 init(){
const designs=all('.four button')
let current=0
function show(){
 designs.forEach((b,i)=>{b.ariaPressed=String(i===current);b.querySelector('svg').style.width=(30+value('cm')*4)+'%'})
 $('h3').textContent=designs[current].textContent+' / '+selected('zone')+' · Desde '+eur(75+Math.max(0,value('cm')-6)*12)
}
designs.forEach((b,i)=>b.onclick=()=>{current=i;show()})
watch(show)
save('Idea de tattoo',()=>$('h3').textContent+' · '+value('cm')+' cm')
 }
}
