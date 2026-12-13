export const before="<section class=\"wrap cols space\""
export const middle=`<section class="chapter" id="editorial"><h2>Tres días con Musa</h2><div><span>01.</span><img loading="lazy" src="../img/pants.jpg" alt=""><div><i>De lunes a viernes</i><h3>Sastrería suave</h3><p>El pantalón rosa cae recto desde la cintura. Combínalo con una camiseta metida por dentro para que se vea el pliegue delantero.</p><a href="#edit">Ver las prendas ↗</a></div></div><div><span>02.</span><img loading="lazy" src="../img/dress.jpg" alt=""><div><i>Una tarde larga</i><h3>Un vestido y poco más</h3><p>El lino crudo se mueve al caminar. Para la tarde, añade el bolso Lacre y recoge el pelo para dejar el escote descubierto.</p><button data-load='{"filter":2}' data-target="edit">Ver accesorios ↗</button></div></div><div><span>03.</span><img loading="lazy" src="../img/coat.jpg" alt=""><div><i>Vuelta a casa</i><h3>La última capa</h3><p>Abierta sobre denim oscuro o cerrada con el cinturón del mismo tejido. La gabardina tiene espacio para una segunda capa de punto.</p><button data-load='{"filter":1}' data-target="edit">Volver a ropa ↗</button></div></div></section>
<div class="chapter" id="medidas"><h2>Guía de tallas</h2><p>Para las partes de arriba, mide el contorno del pecho en centímetros. El resultado orienta sobre el corte de esta colección.</p><table><thead><tr><th>Pecho</th><th>XS</th><th>S</th><th>M</th><th>L</th><th>XL</th></tr></thead><tbody><tr><td>cm</td><td><button>80</button></td><td><button>84</button></td><td><button>88</button></td><td><button>94</button></td><td><button>100</button></td></tr></tbody></table><output>Elige una medida para usar esa talla al abrir las prendas.</output></div>`
export const end=`<div class="chapter" id="atelier"><img loading="lazy" src="../img/fabric.jpg" alt=""><blockquote>El equipo de Barcelona empieza cada edición con una muestra por talla. Probamos cómo se comportan las costuras al sentarnos, ajustamos los largos y solo entonces cortamos la serie. Las pequeñas diferencias en el lino forman parte del tejido.</blockquote></div>
<section class="chapter" id="care"><h2>Lo que dura, se cuida.</h2><p><b>Denim.</b> Lava del revés con prendas de tonos parecidos y seca a la sombra para conservar el índigo.</p><p><b>Lino.</b> Recupera la caída del vestido colgándolo todavía ligeramente húmedo en una percha ancha.</p><p><b>Bolsos.</b> Rellena el interior con papel de seda para conservar la silueta y guarda el asa sin doblar.</p><small>Barcelona · Cambios y atención en tienda · Lun a sáb · 10–20 h</small><br><a href="mailto:hola@musa.example">hola@musa.example</a>　<a href="../" aria-label="Volver al portfolio">↖ Portfolio</a><strong>MUSA</strong></section>`
export const css=`#filter button{border:0;background:none;color:inherit}#filter [aria-pressed=true]{text-decoration:underline;text-underline-offset:6px}
#editorial{padding:5%;background:#f7e7e8}#editorial>div{display:grid;grid-template-columns:12% 41% 41%;gap:3%;align-items:center;margin-block:5vw}#editorial img{height:40vw}#editorial span{font:italic 6vw Fraunces;align-self:start}#editorial>div:nth-of-type(2) img{order:2}#editorial h3{font-size:4vw}
#medidas{padding:7% 7% 0}#medidas table{width:100%;border-collapse:collapse;text-align:center;margin:26px 0}#medidas tr{border-block:1px solid}#medidas button,#medidas th{padding:14px 0;width:16%}#medidas button{width:100%}#medidas .chosen{background:#391423;color:white}
#atelier{display:flex;align-items:center;background:#3a1c24;color:#fff4ed}#atelier img{width:42%;height:50vw}#atelier blockquote{font:italic clamp(24px,2.4vw,48px)/1.4 Fraunces;margin:5%}#care{padding:7% 6% 0}#care small{display:block;margin-top:60px}#care strong{display:block;text-align:center;font:500 27vw/1 Fraunces;letter-spacing:-.08em}
@media(max-width:680px){#editorial>div{display:block;margin-bottom:44px}#editorial h3{font-size:32px}#editorial img{width:82%;height:42vh;margin:12px auto}#atelier{display:block;padding-bottom:24px}#atelier img{width:100%;height:36vh}}`
export function enhance(){
els('#medidas button').forEach((btn,i)=>btn.onclick=()=>{
 els('#size button')[i].click()
 els('#medidas button').forEach(b=>b.classList.toggle('chosen',b===btn))
 el('#medidas output').textContent='Talla '+selected('size')+' preseleccionada. Puedes cambiarla en cada ficha.'
})
finish=()=>{
 const cart=$('#cart')
 let box=cart.querySelector('address')
 if(!box){box=document.createElement('address');cart.append(box)}
 box.textContent='Pedido de prueba · '+($('#total').textContent.includes('gratis')?'Entrega en 3–5 días laborables.':'Recogida en Barcelona de 10 a 20 h.')+' No se ha cobrado nada.'
 box.style.cssText='padding:20px;background:#f7e7e8;margin-top:18px'
 box.scrollIntoView({block:'nearest'})
}
new MutationObserver(()=>el('#cart address')?.remove()).observe($('#items'),{childList:true})
}
