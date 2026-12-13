export const before="<section class=\"pad cols\" id=\"guide\""
export const middle=`<div id="rincones" class="chapter"><small>Cuaderno de botánica urbana</small><figure><img loading="lazy" src="../img/leaves.jpg" alt=""><figcaption><i>Fig. 1　Ventana sur</i><h3>El alféizar soleado</h3>Agrupa las aromáticas en recipientes separados. Así puedes regar la albahaca más a menudo que la lavanda sin moverlas de sitio.<br><button data-load='{"sun":0,"water":1,"area":2}' data-target="guide">Probar sol y riego frecuente ↗</button></figcaption></figure><figure><img loading="lazy" src="../img/plant.jpg" alt=""><figcaption><i>Fig. 2　Patio interior</i><h3>Una pared de sombra</h3>Coloca las hojas más grandes junto al muro y reserva la parte delantera para las plantas más bajas.<br><button data-load='{"sun":2,"water":0,"area":6}' data-target="guide">Probar en sombra ↗</button></figcaption></figure><figure><img loading="lazy" src="../img/pot.jpg" alt=""><figcaption><i>Fig. 3　Balcón</i><h3>Una esquina de macetas</h3>Crea dos alturas con un banco bajo y deja el centro del balcón libre para sentarte.<br><button data-load='{"sun":1,"water":0,"area":4}' data-target="guide">Probar semisombra ↗</button></figcaption></figure></div>`
export const end=`<section id="sustrato" class="chapter"><h2>¿Cuánta tierra?</h2><p>Mide el interior de una jardinera rectangular y la altura hasta la que quieres llenarla. Si vas a trasplantar, descuenta el volumen de los cepellones.</p><div id="boxPot"><span>♧　♧　♧</span></div><label>Largo <input type="number" value="80" min="1" max="300"> cm</label><label>Fondo <input type="number" value="25" min="1" max="300"> cm</label><label>Altura <input type="number" value="20" min="1" max="300"> cm</label><output></output></section>
<div class="chapter" id="year"><h2>Cada cosa a su tiempo.</h2><div><b>Primavera</b><h3>Primeros brotes</h3>Haz una foto de la distribución y anota qué plantas necesitan más espacio antes de añadir macetas.</div><div><b>Verano</b><h3>Horas de sombra</h3>Observa dónde cae el sol de la tarde y agrupa las plantas según su demanda de agua.</div><div><b>Otoño</b><h3>Recoger y reorganizar</h3>Retira las flores secas y guarda las etiquetas de las variedades que quieras repetir.</div><div><b>Invierno</b><h3>Dibujar el siguiente jardín</h3>Aprovecha los huecos para medir el paso y decidir dónde tendrá sentido añadir una jardinera.</div><p>Raíz, Toledo · Lun a vie · 08–16 h<br><a href="mailto:hola@raiz.example">hola@raiz.example</a> ・ <a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></p></div>`
export const css=`#rincones{padding:6%;background:#fbf9ed}#rincones figure{display:flex;align-items:center;gap:6%;margin:40px 0}#rincones img{width:38%;aspect-ratio:1;border-radius:60% 0;mix-blend-mode:multiply}#rincones i{font:italic 22px Fraunces}
#sustrato{padding:6%;text-align:center}#sustrato p{margin:auto}#boxPot{background:#a95633;margin:120px auto 28px;border-top:12px solid #6f4329;color:#214d29;position:relative;border-radius:0 0 20px 20px}#boxPot span{position:absolute;bottom:100%;left:0;right:0;font:42px/1.6 Georgia;white-space:nowrap}#sustrato label{display:inline-block;margin:12px}#sustrato input{width:80px}#sustrato output{display:block;font:28px Fraunces;margin:25px}#year{padding:8%;color:#e6eecc;background:#183820}#year div{display:inline-block;vertical-align:top;max-width:360px;padding:24px;border-left:1px solid}#year p{margin-top:42px}
@media(max-width:600px){#rincones figure{display:block}#rincones img{width:80%;margin:16px auto}}`
export function enhance(){
const fields=els('#sustrato input')
function fill(){
 const [l,f,h]=fields.map(x=>+x.value)
 const liters=l*f*h/1000
 el('#boxPot').style.width=Math.min(100,45+l/3)+'%'
 el('#boxPot').style.height=Math.min(240,60+h*2)+'px'
 el('#sustrato output').value=fields.every(x=>x.value&&x.validity.valid)?liters.toFixed(1)+' L · '+Math.ceil(liters/20)+' sacos de 20 L':'Revisa las medidas'
}
el('#sustrato').oninput=fill;fill()
finish=(_,t)=>{
 const current=Math.floor(((new Date().getMonth()+10)%12)/3)
 const block=els('#year div')[[3,0,1,2][current]]
 block.style.background='#345a37'
 el('#year h2').textContent=t.split('\n')[0]+' esta temporada'
 reveal(block)
}
}
