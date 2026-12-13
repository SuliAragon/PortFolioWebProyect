import {img, choices, range, action} from './ui.mjs'
export default {
 html:`<div id="folio"><header class="stack"><b class="logo">Línea.</b><small>Interiorismo<br>Palma de Mallorca</small><h1>Casas con luz</h1><div id="arrows" class="row"><button aria-label="Anterior">←</button><span></span><button aria-label="Siguiente">→</button></div><a href="#brief">Cuéntanos tu idea ↘</a><a href="#entregas">Servicios y tarifas</a></header><figure>${img('home','Salón luminoso')}<figcaption></figcaption></figure></div>
<div class="pad" id="brief"><small>Consulta inicial</small><h2>¿Qué vas a transformar?</h2>${choices('space','Un salón|Una cocina|Toda la vivienda')}<div class="cols space"><div>${range('area','Superficie · m²',10,200,45,5)}${choices('scope','Distribución|Diseño integral|Decoración')}</div><div><p></p><h3></h3>${action('Crear ficha de proyecto')}</div></div></div>`,
 css:`body{--display:Fraunces;--weight:500;--radius:0}#folio{display:grid;grid-template-columns:30% auto;padding:3vw;gap:3vw}header{justify-items:start}figure img{height:80vh;animation:enter .5s}h1{font-size:7vw;font-style:italic}figcaption{padding:12px 0;font-size:15px}#arrows button{font-size:32px}#brief{background:#d7d4ca}#brief h2{margin-top:24px}@media(max-width:800px){#folio{display:flex;flex-direction:column;padding:6%}header{grid-template-columns:1fr 1fr;align-items:center}header h1{grid-column:span 2;font-size:13vw}figure img{height:46vh}#arrows{gap:8px}}`,
 init(){
carousel('arrows',[['home','Casa Olivo · Palma'],['kitchen','Cocina abierta · Sóller'],['wall','Residencia Mar · Portixol']],([src,label],i)=>{
 $('img').src=picture(src);$('img').alt=label;$('figcaption').textContent=label;$('#arrows span').textContent='0'+(i+1)+' / 03'
})
watch(()=>{
 const i=index('scope')
 $('h3').textContent=eur(value('area')*[18,48,26][i])+' en honorarios'
 $('p').textContent=['Plano y dos alternativas de circulación.','Planos, materiales, iluminación y mobiliario.','Paleta de color y selección de piezas.'][i]
})
save('Proyecto Línea',()=>selected('space')+' · '+value('area')+' m² · '+selected('scope')+'\n'+$('h3').textContent)
 }
}
