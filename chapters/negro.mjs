export const before="<div class=\"pad\" id=\"flash\""
export const middle=`<div class="chapter" id="lenguajes"><div><small>A / Trazo</small><strong>Línea fina</strong><p>Contornos continuos con pequeñas interrupciones. Reservamos espacio entre líneas para mantener legible la forma.</p></div><div><small>B / Masa</small><strong>Negro sólido</strong><p>Manchas compactas y siluetas recortadas. El dibujo se construye a partir del contraste entre el relleno y los huecos.</p></div><div><small>C / Ritmo</small><strong>Geometría</strong><p>Repeticiones de arcos, triángulos y tramas. Preparamos la composición siguiendo el eje del brazo o de la pierna.</p></div></div>`
export const end=`<div class="chapter" id="stencil" hidden><h2>Prueba de tinta</h2><div></div><output></output><button>Invertir tinta ◐</button></div>
<div class="chapter" id="escala"><img loading="lazy" src="../img/ink.jpg" alt=""><div><h2>Del papel a la piel</h2><p>Partimos de dos o tres referencias y una idea de tamaño. El artista dibuja varias siluetas en negro para comprobar cómo se reconocen de lejos. El día de la cita presentamos la plantilla sobre la zona elegida antes de decidir la colocación.</p><h3>Una marca de 5 cm</h3>Proponemos formas sencillas y una sola dirección de línea. La muñeca y el antebrazo permiten probar varias posiciones.<br><button data-load='{"cm":5,"zone":0}' data-target="flash">Probar en brazo ↗</button><h3>Una pieza de 10 cm</h3>El formato permite separar las zonas negras, aumentar el espacio negativo y probar un diseño vertical.<br><button data-load='{"cm":10,"zone":1}' data-target="flash">Probar en pierna ↗</button><h3>Composición de 15 cm</h3>Probamos varias plantillas en la espalda para elegir cómo se lee la composición desde ambos lados.<br><button data-load='{"cm":15,"zone":2}' data-target="flash">Probar en espalda ↗</button></div></div>
<div class="chapter" id="tattoo">BCN.　<a href="mailto:hola@negro.example">hola@negro.example</a><p>Antes de escribirnos, piensa en la zona del cuerpo, el tamaño y las referencias que te interesan. Atendemos con cita previa.</p>Mar a sáb · 12–20 h　<a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></div>`
export const css=`#lenguajes{padding:5%}#lenguajes div{border-top:2px solid;padding:24px 0}#lenguajes strong{display:block;font:800 10vw/.95 'Barlow Condensed';text-transform:uppercase}#lenguajes div:first-child strong{-webkit-text-stroke:1px white;color:transparent}#lenguajes p{margin-top:14px}
#stencil{text-align:center;padding:6%;background:#eee;color:#101010}#stencil svg{width:min(70%,340px)}#stencil.inverse{filter:invert(1)}#stencil button{display:block;margin:20px auto;text-decoration:underline}#escala{display:flex;align-items:start;gap:6%;padding:6%}#escala img{width:40%;filter:grayscale(1);position:sticky;top:5vh}#tattoo{padding:6%;font:700 4vw 'Barlow Condensed';background:white;color:black}#tattoo p{font:18px 'DM Sans';margin:26px 0}
@media(max-width:680px){#escala{display:block}#escala img{position:static;width:100%;margin-bottom:20px}}`
export function enhance(){
finish=(_,text)=>{
 const symbol=el('.four [aria-pressed=true] svg').cloneNode(true)
 symbol.style.width=''
 el('#stencil div').replaceChildren(symbol)
 el('#stencil output').value=text
 reveal(el('#stencil'))
}
$('#save').textContent='Probar tinta'
el('#stencil button').onclick=()=>el('#stencil').classList.toggle('inverse')
}
