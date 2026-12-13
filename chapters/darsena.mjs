export const before="<form id=\"mesa\""
export const middle=`<div class="chapter" id="bodega"><h2>En la copa</h2><p>Al recibir las cajas del día, cocina decide qué piezas van enteras a la brasa y cuáles se servirán en el menú de mediodía. En la primera página de la carta anotamos los cambios y la procedencia de la pesca.</p><div><em>5 €</em><h3>Blanco de la ría</h3>Fresco y cítrico. Lo servimos con los mejillones en escabeche y la merluza.</div><div><em>5,50 €</em><h3>Tinto atlántico</h3>Ligero y ligeramente frío para acompañar el arroz de pulpo.</div><div><em>3,50 €</em><h3>Mosto de manzana</h3>Una alternativa sin alcohol con notas de manzana verde y un final ácido.</div></div>`
export const end=`<div class="chapter" id="planMesa" hidden><div></div><output></output><p>Vista previa de sala · Sin reserva efectiva</p></div>
<div class="chapter" id="celebrar"><h2>Cuando se alarga la mesa</h2><article><h3>Hasta diez comensales</h3>Organizamos una mesa rectangular y servimos un solo menú para todo el grupo. Elige la hora en el formulario de sala.</article><article><h3>El salón de arriba</h3>El espacio se puede cerrar para reuniones familiares. Preparamos un aperitivo de pie y una sobremesa con café y postres en el centro.</article><article><h3>Primeras raciones</h3>Para los encuentros cortos montamos una barra de conservas, verduras de temporada y pan tostado.</article></div>
<div class="chapter" id="ria"><h3>Dársena · Vigo</h3><p>Solo está disponible en los turnos de las 13:30 y las 15:00. Por la noche ofrecemos Lonja y Degustación.</p><p>Los menús incluyen pan y servicio de mesa. Las bebidas se eligen y facturan aparte.</p><p>Trabajamos con lo que llega de la lonja. Confirmamos los cambios al presentar la carta.</p><br>Mar a dom · 13–23 h<br><a href="mailto:hola@darsena.example">hola@darsena.example</a> / <a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></div>`
export const css=`#bodega{margin:0 auto 6%;max-width:800px;padding:4%;border:5px double}#bodega div{border-top:1px dotted;padding:26px 0;margin-top:24px}#bodega em{float:right}#bodega h3{margin:0 0 12px}
#planMesa{text-align:center;padding:64px 0;background:#e6d5bd;color:#112d36}#planMesa div{width:230px;aspect-ratio:1;margin:22px auto 55px;border-radius:50%;border:2px solid;position:relative;background:radial-gradient(#25391f 5%,#fff5df 6%)}#planMesa span{position:absolute;width:34px;height:34px;border-radius:50%;background:#112d36;color:white;line-height:34px;transform:translate(-50%,-50%)}#planMesa p{margin:auto}
#celebrar{padding:9% 6%;background:linear-gradient(#00131dbd,#00131de0),url(../img/dish.jpg) center/cover}#celebrar article{display:inline-block;width:min(100%,360px);vertical-align:top;padding-right:25px}#ria{padding:6%;font:italic 20px/1.5 Fraunces}#menu button{border:0;border-bottom:1px solid}`
export function enhance(){
finish=(_,t)=>{
 const n=value('people')
 el('#planMesa div').innerHTML=Array.from({length:n},(_,i)=>'<span style="left:'+(50+50*Math.cos(i*6.283/n))+'%;top:'+(50+50*Math.sin(i*6.283/n))+'%">'+(i+1)+'</span>').join('')
 el('#planMesa output').value=t
 reveal(el('#planMesa'))
}
}
