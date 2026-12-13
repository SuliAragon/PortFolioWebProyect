import {img, choices, action} from './ui.mjs'
export default {
 html:`<div class="plan"><header><b class="logo">◩ BLOQUE</b><span>Zaragoza<br>Albañilería y reforma</span><a href="#casos">Obras</a><a href="#coste">Medir obra ↘</a></header><div class="work"><h1>De obra.</h1>${img('brick','Albañiles trabajando')}<p>Tabiques, yesos y alicatados para viviendas y comercios.</p></div></div>
<section class="pad cols" id="coste"><div class="stack"><small>01 — Calculadora de pared</small><h2>Mide tu reforma</h2>${choices('job','Alicatar|Tabique|Enlucir')}<div class="cols"><label>Longitud (m)<input type="number" id="base" required min="1" max="10" step=".1" value="5"></label><label>Altura (m)<input type="number" id="height" required min="2" max="4" step=".1" value="2.5"></label></div><label><input id="door" type="checkbox"> Descontar una puerta de 1,8 m²</label></div><article><div id="wall"></div><h3></h3><p>Mano de obra sin materiales · Precio orientativo</p>${action('Preparar medición')}</article></section>
<section class="cols">${img('build','Revisión de plano')}<div class="pad"><h2>Plan de obra</h2><ol id="contrato"><li><strong>Replanteo</strong><br>Medimos el paño y revisamos el estado del soporte en la primera visita.</li><li><strong>Presupuesto cerrado</strong><br>Separamos materiales, mano de obra y retirada de residuos.</li><li><strong>Entrega</strong><br>Recorremos la estancia limpia contigo y anotamos los últimos remates.</li></ol></div></section>`,
 css:`#contrato{border-left:4px solid;padding-left:34px}#contrato li{margin:20px 0;padding-left:8px;list-style:square}#contrato li::marker{font-size:24px}#coste label input[type=number]{display:block;border-radius:0;border:2px solid;width:100%;margin-top:5px;font:22px monospace}
body{--display:'Barlow Condensed';--radius:0}.plan{display:grid;grid-template-columns:23% auto;padding:3vw}header{display:flex;flex-direction:column;justify-content:space-between;border-right:3px solid}.work{padding-left:4vw}h1{text-transform:uppercase;font-size:18vw;line-height:.86}.work img{height:45vh;filter:grayscale(1)}.work p{margin-top:20px}#coste{background:#fffaf0}#wall{border:3px solid;background:repeating-linear-gradient(#0003 0 1px,transparent 1px 24px),repeating-linear-gradient(90deg,#0003 0 1px,#ffcc37 1px 24px);transition:all .4s;position:relative}#wall.open:after{content:'';position:absolute;bottom:-4px;left:8%;width:18%;height:72%;background:#fffaf0;border:2px solid;border-bottom:0}.cta{margin-top:24px}@media(max-width:800px){.plan{display:block;padding:5vw}header{flex-direction:row;border:0;margin-bottom:32px}header span{display:none}.work{padding:0}h1{font-size:25vw}}`,
 init(){
watch(()=>{
 const a=value('base'),b=value('height'),door=$('#door').checked
 $('#save').disabled=!$('#base').validity.valid||!$('#height').validity.valid
 if($('#save').disabled){$('h3').textContent='Longitud de 1 a 10 m y altura de 2 a 4 m. Usa un decimal.';return}
 const area=a*b-(door?1.8:0)
 $('#wall').style.width=a*10+'%'
 $('#wall').style.height=b*60+'px'
 $('#wall').classList.toggle('open',door)
 $('h3').textContent=area.toFixed(2)+' m² / '+eur(area*[32,45,17][index('job')])
})
save('Medición',()=>selected('job')+' · '+value('base')+' × '+value('height')+' m\n'+$('h3').textContent)
 }
}
