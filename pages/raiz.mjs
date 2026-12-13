import {img, choices, range, action} from './ui.mjs'
export default {
 html:`<div id="garden"><div class="stack pad"><small>Raíz　✳　 Jardinería urbana</small><h1>¿Qué crece en tu balcón?</h1><p>Elige tus condiciones y encuentra una planta para empezar.</p><a href="#guide">Hacer la prueba ↓</a><a href="#sustrato">Calcular sustrato</a></div>${img('plant','Plantas y sustrato')}</div>
<section class="pad cols" id="guide"><div class="stack"><h2>Tu rincón verde</h2>${choices('sun','Sol directo|Semisombra|Sombra')}${choices('water','Riego ocasional|Riego frecuente')}${range('area','Superficie de jardín · m²',1,60,8)}</div><article>${img('pot','Maceta de interior')}<h3></h3><p></p>${action('')}</article></section>`,
 css:`body{--display:Fraunces;--weight:500}#garden{display:grid;grid-template-columns:55% 45%}#garden img{height:85svh;border-radius:60% 0 0}h1{font-size:7vw}#guide{background:#f8f6e8}article{background:#dce4cb;padding:30px;border-radius:24px}article img{height:24vh;mix-blend-mode:multiply}.cta{margin-top:22px}@media(max-width:800px){#garden{display:flex;flex-direction:column}#garden img{height:40svh}h1{font-size:14vw}}`,
 init(){
watch(()=>{
 const i=index('sun')*2+index('water')
 $('h3').textContent=['Lavanda','Albahaca','Aloe','Menta','Aspidistra','Helecho'][i]
 $('article p').textContent=['Sustrato ligero y drenaje rápido.','Reserva las hojas tiernas para cocinar.','Deja secar el sustrato entre riegos.','Usa una maceta propia para controlar su expansión.','Evita los encharcamientos.','Busca un rincón fresco con humedad.'][i]
 $('#save').textContent='Ver temporada · '+eur(value('area')*[42,35,42,35,42,35][i])
})
save('Plan de plantación',()=>$('h3').textContent+' · '+selected('sun')+' · '+selected('water')+'\n'+$('article p').textContent+'\n'+value('area')+' m² · '+$('#save').textContent)
 }
}
