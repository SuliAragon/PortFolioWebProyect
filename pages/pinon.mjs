import {img, choices, action} from './ui.mjs'
export default {
 html:`<nav><strong class="logo">◎ PIÑÓN</strong><small>Girona / Taller ciclista</small><a href="#transmision">Desarrollos ↓</a></nav>
<section class="wrap"><h1>¿Qué falla?</h1><p>Elige una zona de la bicicleta para ver la intervención.</p><div class="bike">${img('bike','Bicicleta urbana')}${['Cambio','Rueda','Cuadro'].map((x,i)=>`<button aria-label="${x}">0${i+1}</button>`).join('')}</div></section>
<article class="pad"><small id="part"></small><h2></h2><p></p><div class="row">${choices('slot','Mañana|Tarde')}${action('Preparar resguardo')}</div></article>
${img('wheels','Bicicleta en la calle','wide')}`,
 css:`body{--display:'Barlow Condensed';--button:#c7ff19;--text:black}h1{color:var(--accent);font-style:italic;text-transform:uppercase}.bike{position:relative;max-width:780px;margin:auto}.bike button{position:absolute;background:white;color:#111;left:20%;top:60%;width:48px;height:48px;border-radius:50%;box-shadow:0 0 0 8px #fff3}.bike button:nth-of-type(2){left:74%}.bike button:last-child{left:45%;top:35%}.bike button[aria-pressed=true]{background:var(--accent);transform:scale(1.2)}article{background:#101112}article .row{margin-top:28px}h2{margin:12px 0}.wide{height:42vh}`,
 init(){
const buttons=all('.bike button')
buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach(el=>el.ariaPressed=String(el===b))
 $('#part').textContent=b.ariaLabel
 $('h2').textContent=['Ajuste de cambio · 18 €','Centrado de rueda · 22 €','Revisión general · 60 €'][i]
 $('article p').textContent=['Ajustamos la tensión y revisamos el salto entre piñones.','Comprobamos la alineación de la llanta y la tensión de los radios.','Chequeo de cuadro, dirección, transmisión y frenos.'][i]
 if(document.activeElement===b)$('article').scrollIntoView({block:'nearest'})
})
buttons[0].click()
save('Visita al taller',()=>$('h2').textContent+' · '+selected('slot'))
 }
}
