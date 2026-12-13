import {img, choices, action} from './ui.mjs'
export default {
 html:`<div class="notice">Envíos gratuitos a partir de 100 €　 /　 Cambios en tienda</div>
<nav><a href="#edit">Comprar</a><span class="logo">M U S A</span><button id="bag">Bolsa (0)</button></nav>
<section class="spread">${img('style','Campaña de temporada')}<div><small>Barcelona · Edición 01</small><h1>Entre<br><i>estaciones</i></h1><a href="#edit">Explorar la colección ↓</a></div>${img('fashion','Estilismo de la colección')}</section>
<article class="wrap space" id="edit"><div class="between"><div><h2>La selección</h2><a href="#editorial">Ideas de estilo</a>　<a href="#medidas">Guía de tallas</a></div>${choices('filter','Todo|Ropa|Accesorios')}</div>
<div class="three" id="shop">${['coat','dress','pants','bag','denim','top'].map((x,i)=>`<button>${img(x)}<span class="between">${['Gabardina Arena','Vestido Alba','Pantalón Rosa','Bolso Lacre','Vaquero Índigo','Camiseta Estudio'][i]} <b>${[125,92,75,58,95,48][i]} €</b></span></button>`).join('')}</div></article>
<section class="wrap cols space"><h2>En el probador</h2><div><p>Las medidas de la tabla son del cuerpo. Si estás entre dos tallas, sube una para llevar la prenda más suelta.</p><p><em>Cambios en Barcelona</em><br>Trae la prenda con su etiqueta y el justificante a la tienda en un plazo de 30 días.</p></div></section>
<dialog id="drawer"><button aria-label="Cerrar">×</button><div id="product" class="stack"><img src="../img/coat.jpg" alt="Prenda seleccionada"><h3></h3><p id="fabric"></p><a id="fit-guide" href="#medidas">Consultar talla ↗</a>${choices('size','XS|S|M|L|XL')}${action('Añadir a la bolsa','add')}</div><div id="cart" hidden><h2>Tu bolsa</h2><div id="items"></div><h3 id="total"></h3>${action('Revisar pedido')}</div></dialog>`,
 css:`body{--paper:#fffdf9;--display:Fraunces;--weight:500;--radius:0}.notice{font-size:12px;padding:8px;text-align:center;background:#431222;color:white}nav{display:grid;grid-template-columns:1fr auto 1fr}#bag{text-align:right}.logo{font-size:clamp(20px,3vw,50px)}
.spread{display:grid;grid-template-columns:32% 36% 32%;align-items:center;text-align:center;background:#f7e7e8}
.spread img{height:74svh;object-position:50% 30%}.spread img:last-child{width:85%;height:54svh}
h1{font-size:6.4vw;margin:4vw 0}.spread a{font-size:15px}
#shop{margin-top:30px;row-gap:36px}#shop img{aspect-ratio:4/5;margin-bottom:12px}#shop button:hover img{object-position:50% 35%}
#shop span{font-size:15px}#drawer{margin:0 0 0 auto;width:min(460px,100%);height:100dvh;max-height:100dvh}#product img{height:41vh}#items div{padding:18px 0;border-bottom:1px solid}
@media(max-width:800px){.spread{grid-template-columns:50% 50%}.spread img{height:57svh}.spread img:last-child{display:none}h1{font-size:9.2vw;margin:30px 0}.spread small{font-size:10px}.three{grid-template-columns:1fr 1fr;gap:12px}#shop span{gap:4px;display:grid;text-align:left}.notice{font-size:10px}nav{gap:5px}}`,
 init(){
const stock=all('#shop button'),bag=[]
let active
function show(cart){
 $('#product').hidden=cart
 $('#cart').hidden=!cart
 if(!$('#drawer').open)pop('drawer')
}
function render(){
 show(true)
 $('#items').replaceChildren()
 bag.forEach((item,i)=>{
 const row=document.createElement('div')
 row.className='between'
 row.textContent=item.name
 const remove=document.createElement('button')
 remove.textContent='Quitar'
 remove.onclick=()=>{bag.splice(i,1);render()}
 row.append(remove);$('#items').append(row)
 })
 $('#bag').textContent='Bolsa ('+bag.length+')'
 const n=bag.reduce((sum,p)=>sum+p.price,0)
 $('#total').textContent=n?'Total '+eur(n)+(n>=100?' · Envío gratis':' · Recogida en tienda'):'Tu bolsa está vacía'
 $('#save').hidden=!n
}
watch(()=>stock.forEach((b,i)=>b.hidden=index('filter')===1?i===3:index('filter')===2&&i!==3))
stock.forEach((btn,i)=>btn.onclick=()=>{
 active=btn
 $('#product img').src=btn.querySelector('img').src
 $('#product h3').textContent=btn.innerText
 $('#fabric').textContent=['Gabardina de algodón con cinturón y solapa ancha.','Vestido corto de lino, con hombros descubiertos.','Tiro alto y pernera ancha. Tejido de sarga ligera.','Asa corta y cierre metálico. Talla única.','Denim oscuro de algodón. Corte recto y cinco bolsillos.','Algodón estampado, de corte holgado.'][i]
 $('#size').hidden=i===3;$('#fit-guide').hidden=i===3
 show(false)
})
$('#drawer button').onclick=()=>$('#drawer').close()
$('#fit-guide').onclick=()=>$('#drawer').close()
$('#bag').onclick=render
$('#size button:nth-child(3)').click()
$('#add').onclick=()=>{
 bag.push({name:active.textContent+($('#size').hidden?'':' · '+selected('size')),price:parseInt(active.querySelector('b').textContent)})
 render()
}
save('Pedido Musa',()=>bag.map(x=>x.name).join('\n')+'\n'+$('#total').textContent)
 }
}
