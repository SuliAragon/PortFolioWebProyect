export const before="<section class=\"cols\">"
export const middle=`<div class="chapter" id="casos"><h2>Libro de obras</h2><figure><img loading="lazy" src="../img/bath.jpg" alt=""><figcaption><code>ZGZ / 01 — Alicatado</code><h3>Baño compacto</h3>Alicatado a media altura y remate en las esquinas de una ducha. Estudiamos el despiece para evitar tiras estrechas en el frente.</figcaption></figure><figure><img loading="lazy" src="../img/kitchen.jpg" alt=""><figcaption><code>ZGZ / 02 — Enlucido</code><h3>Cocina abierta</h3>Regularización de la pared que queda detrás de las encimeras y preparación del frente para colocar azulejos.</figcaption></figure><figure><img loading="lazy" src="../img/studio.jpg" alt=""><figcaption><code>ZGZ / 03 — Tabiquería</code><h3>Despacho</h3>División de una sala diáfana en dos zonas de trabajo con un nuevo paso para comunicar los espacios.</figcaption></figure></div>`
export const end=`<div class="chapter" id="tile"><h2>Despiece de la pared</h2><p>Usamos el ancho y la altura del croquis. La retícula muestra piezas completas y recortes, sin descontar puertas. La compra se estima sobre los m² netos con un 10 % para cortes.</p><select aria-label="Formato de baldosa"><option>30 × 30</option><option>60 × 30</option><option>90 × 45</option></select> cm <div></div><output></output> <a href="#coste">Editar pared ↑</a></div>
<div class="chapter" id="partidas"><h2>Alcance del encargo</h2><dl><dt>¿Se incluye el escombro en la estimación?</dt><dd>La calculadora muestra mano de obra. En la visita medimos el volumen de residuos para añadir sacos, transporte y retirada.</dd></dl><dl><dt>¿Hacéis la obra por fases?</dt><dd>En viviendas ocupadas podemos organizar los trabajos por habitaciones y pactar la entrega de cada estancia.</dd></dl><dl><dt>¿Se puede aportar material?</dt><dd>Sí. Revisamos los formatos y cantidades contigo y anotamos quién se encarga de cada entrega.</dd></dl><p>En la visita revisamos el acceso al ascensor, horarios de la comunidad y el encuentro con los techos.</p></div>
<div class="chapter" id="obraFin">BLOQUE ／ ZARAGOZA <p>Lun a vie · 08–17 h · <a href="mailto:hola@bloque.example">hola@bloque.example</a>　<a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></p></div>`
export const css=`#casos{padding:6%;background:#171712;color:#ffce39}#casos figure{display:flex;gap:4%;align-items:center;border-bottom:1px solid;padding:25px 0}#casos img{width:38%;height:28vw}#casos figcaption{flex:1}#casos h3{font-size:5vw}
#tile{padding:7%;background:#f5efe5}#tile select{margin:20px 0}#tile div{max-width:760px;background:linear-gradient(90deg,black 2px,transparent 2px),linear-gradient(black 2px,#e6a438 2px);border:1px solid;margin-bottom:24px}#tile output{font-weight:bold}#partidas{padding:6%}#partidas dl{border-top:4px solid;padding:22px 0}#partidas dt{font-size:22px;font-weight:bold}#partidas dd{margin:14px 0}#obraFin{padding:5%;font:800 9vw 'Barlow Condensed';border-top:12px dashed}#obraFin p{font:16px 'DM Sans'}
@media(max-width:620px){#casos figure{display:block}#casos img{width:100%;height:46vw;margin-bottom:16px}#casos h3{font-size:32px}}`
export function enhance(){
function tiles(){
 const w=value('base'),h=value('height'),[x,y]=el('#tile select').value.split(' × ').map(Number)
 const wall=el('#tile div')
 if(!el('#base').validity.valid||!el('#height').validity.valid){
  wall.hidden=true
  el('#tile output').textContent='Corrige las medidas de la pared para ver el despiece.'
  return
 }
 wall.hidden=false
 wall.style.aspectRatio=w+'/'+h
 wall.style.width=Math.min(100,w/h*75)+'%'
 wall.style.backgroundSize=x/w+'% '+y/h+'%'
 el('#tile output').textContent=Math.ceil((w*h-(el('#door').checked?1.8:0))*11000/(x*y))+' piezas estimadas.'
}
document.addEventListener('input',tiles);tiles()
finish=(_,text)=>{el('#partidas h2').textContent=text;reveal(el('#partidas'))}
}
