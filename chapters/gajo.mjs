export const before="<div class=\"cover\""
export const middle=`<div class="chapter" id="citrus"><h2>De octubre a mayo</h2><div><strong>Oct — Dic</strong><h3>Mandarina temprana</h3>Pequeña, aromática y fácil de pelar. Es la primera que reservamos para las cajas de merienda.</div><div><strong>Dic — Mar</strong><h3>Naranja de mesa</h3>Gajos firmes y una piel gruesa. La recogemos en varias pasadas para elegir la que ya está en su punto.</div><div><strong>Mar — May</strong><h3>Naranja tardía</h3>Más zumo y un final ácido. La última cosecha del año se alarga hasta la primavera.</div></div>
<div class="chapter" id="loadCrate"><h2>Cajas del puesto</h2><div><b>Desayunos</b>　Una caja de cuatro kilos de naranja con un kilo de limones para aliños y limonada. <button data-load='{"orange":4,"mandarin":0,"lemon":1}' data-target="caja">Llenar con 5 kg ↗</button></div><div><b>Meriendas</b>　Elige tres kilos de mandarina y un kilo de naranja de mesa. Separamos las piezas por tamaño. <button data-load='{"orange":1,"mandarin":3,"lemon":0}' data-target="caja">Llenar con 4 kg ↗</button></div><div><b>Compartir</b>　Preparamos cinco kilos de cada cítrico y añadimos bolsas de papel para repartir la compra. <button data-load='{"orange":5,"mandarin":5,"lemon":5}' data-target="caja">Llenar con 15 kg ↗</button></div></div>`
export const end=`<div class="chapter" id="recipe"><img loading="lazy" src="../img/salad.jpg" alt=""><div><small>Receta del puesto 17</small><h2>Naranja, hinojo y aceitunas</h2><p>Corta dos naranjas en ruedas finas y recoge el zumo en un cuenco. Añade hinojo laminado, cebolla morada y aceitunas negras. Bate el zumo reservado con aceite de oliva y reparte el aliño justo antes de servir.</p><p><b>¿Puedo traer mi propia caja?</b> Sí. La pesamos vacía y descontamos la tara antes de añadir la fruta.</p><p><b>¿Qué pasa si una variedad se acaba?</b> Te proponemos la fruta de temporada más parecida antes de cambiar el contenido o el precio.</p><p><b>¿Hay un mínimo?</b> Puedes escoger desde un kilo de una sola variedad hasta quince kilos por caja en el configurador.</p><br><a href="mailto:hola@gajo.example">hola@gajo.example</a><br><a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></div></div>`
export const css=`#citrus{padding:6%;display:flex;flex-wrap:wrap;gap:4%}#citrus h2{width:100%}#citrus div{flex:1 1 210px;padding-block:22px}#citrus strong{display:grid;place-items:center;aspect-ratio:1;border-radius:50%;background:#ff8724;font-size:23px;margin:auto;width:min(68%,240px);transform:rotate(-12deg)}#citrus div:first-of-type strong{background:#ffc41f}#loadCrate{background:#19432d;color:#fff4ab;padding:7%}#loadCrate div{border-top:2px solid;padding-block:22px}#loadCrate b{font-size:24px}#recipe{display:grid;grid-template-columns:45% auto}#recipe img{height:100%}#recipe>div{padding:8%}#caja label{display:flex;align-items:center;justify-content:space-between}#caja input{max-width:76px;background:#fff2b0}#caja output{display:none}
@media(max-width:700px){#recipe{display:block}#recipe img{height:290px}}`
export function enhance(){
for(const x of all('#caja input')){
 x.type='number';x.required=true
 x.addEventListener('input',()=>{x.value=Math.min(5,Math.max(0,Math.round(+x.value)))})
}
finish=()=>{
 const order=all('#caja input').map(x=>x.value)
 const target=el('#crate+p')
 target.textContent='Etiqueta 17—'+order.join('')+' / '+order.reduce((a,x)=>a+Number(x),0)+' kg · '+$('#save').textContent+' · Recogida de prueba'
 target.style.cssText='font-family:monospace;padding:26px 12px 12px;border-top:24px solid transparent;border-image:repeating-linear-gradient(90deg,#141414 0 3px,white 3px 6px,#141414 6px 7px,white 7px 9px) 25;background:white'
 reveal(target)
}
}
