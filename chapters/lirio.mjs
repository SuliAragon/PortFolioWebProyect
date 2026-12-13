export const before="<div class=\"pad center\">"
export const middle=`<div class="chapter" id="flores"><h2>Un herbario para regalar</h2><figure><img loading="lazy" src="../img/violet.jpg" alt=""><figcaption>✿ Granate<h3>Rosa de jardín</h3>Un centro de color intenso con hojas oscuras. Para acompañar una nota corta y personal.</figcaption></figure><figure><img loading="lazy" src="../img/flowers.jpg" alt=""><figcaption>✿ Mandarina<h3>Tulipán</h3>Tallos sueltos que siguen cambiando de dirección dentro del jarrón. Nos gustan en una sola gama.</figcaption></figure><figure><img loading="lazy" src="../img/pink.jpg" alt=""><figcaption>✿ Multicolor<h3>Ramo de mercado</h3>Flor menuda y cabezas de distintos tamaños. Cambiamos la mezcla con cada llegada al puesto.</figcaption></figure></div>`
export const end=`<section class="chapter" id="tarjetas"><h2>Si te faltan palabras…</h2><p>Toma una de nuestras tarjetas y personalízala antes de enviarla con el ramo.</p><button><small>Celebrar</small><i>«Hoy mandas tú»</i>Envolvemos las flores en papel rosa y dejamos la tarjeta a la vista. Una buena opción para abrir el regalo en una comida.</button><button><small>Recordar</small><i>«Volvería a aquel día»</i>Agrupamos los rojos en el centro y escondemos el mensaje entre las hojas.</button><button><small>Sorprender</small><i>«Pasaba por aquí»</i>Un ramo pequeño, fácil de llevar y de colocar en una jarra de agua.</button></section>
<div class="chapter" id="semanal"><h2>Un lunes con flores</h2>Renovamos los ramos de tu local cada lunes. Cuatro entregas de un ramo Petit cuestan 112 € al mes, transporte aparte. Puedes devolver el jarrón de la semana anterior al recoger el siguiente.<p><b>¿Veré exactamente las mismas flores?</b> Usamos la fotografía como guía de color. Las variedades dependen de la llegada de cada mañana.</p><p><b>¿Se puede firmar la tarjeta?</b> Escribe tu nombre al final de la dedicatoria si quieres que aparezca. Copiamos el texto a mano.</p><p><b>¿Puedo pasar justo antes de la cena?</b> La recogida está disponible hasta las siete de la tarde, de lunes a sábado.</p><h3>✿ Lirio, Valencia</h3><a href="mailto:hola@lirio.example">hola@lirio.example</a> · Lun a sáb · 09–19 h<br><a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></div>`
export const css=`#flores{padding:7%;overflow:hidden}#flores figure{display:flex;align-items:center;gap:8%;margin:42px auto;max-width:880px}#flores img{width:42%;aspect-ratio:1;border-radius:48% 52% 43% 57%;box-shadow:8px 8px #f8cbdf}#flores figure:nth-child(odd){flex-direction:row-reverse}#tarjetas{padding:7%;text-align:center;background:#ffdded}#tarjetas p{margin:auto}#tarjetas button{display:inline-grid;width:min(100%,290px);margin:28px 8px;gap:20px;vertical-align:top;padding:22px;background:#fff9e6;transform:rotate(-4deg);box-shadow:4px 8px 18px #3b122630;font-size:15px}#tarjetas button:nth-of-type(2){transform:rotate(5deg)}#tarjetas i{font:italic 28px Fraunces}#semanal{padding:8%;max-width:940px;margin:auto}#semanal p{margin-top:24px}#semanal h3{margin-top:58px}#size{font-family:Fraunces}
@media(max-width:550px){#flores figure:nth-child(n){display:block}#flores img{width:66%;margin:auto auto 22px}}`
export function enhance(){
els('#tarjetas button').forEach((btn,i)=>btn.onclick=()=>{
 const field=el('figure + div input')
 field.value=btn.querySelector('i').textContent.slice(1,-1)
 els('#occasion button')[i].click()
 field.focus()
})
finish=()=>{
 const card=document.createElement('canvas')
 card.width=1200;card.height=820
 const ctx=card.getContext('2d')
 ctx.drawImage(el('figure img'),0,0,1200,820)
 ctx.fillStyle='#fffaec';ctx.fillRect(100,170,1000,480)
 ctx.fillStyle='#422477';ctx.textAlign='center';ctx.font='italic 44px Georgia'
 const lines=el('figcaption').textContent.match(/.{1,30}/gu)||[]
 lines.forEach((s,i)=>ctx.fillText(s,600,300+i*65,920))
 ctx.font='24px Georgia';ctx.fillText('✿ Lirio · Valencia',600,590)
 const a=document.createElement('a');a.href=card.toDataURL();a.download='tarjeta-lirio.png';a.click()
}
$('#save').textContent='Descargar dedicatoria PNG'
}
