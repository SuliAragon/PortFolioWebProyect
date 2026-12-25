import {readFileSync} from 'node:fs'
export const css=readFileSync(new URL('./minuto.css',import.meta.url),'utf8')
export const before='<div class="cols pad" id="detail"'
const path='../relojes/editorial/'
const collection=[
 {name:'Nieve',size:'Ø 38 mm',strap:'Cuero coñac',price:98,place:'Parte Vieja',hour:'09:15',alt:'Una mujer con traje de lino y el modelo Nieve en la muñeca toma un café al sol',story:'La primera mesa al sol, un café corto y el periódico abierto por la mitad. El cuero coñac recoge los tonos del lino. Sobre la esfera marfil, el segundero rojo es el único toque de color vivo.'},
 {name:'Grafito',size:'34,4 mm',strap:'Metal negro',price:115,place:'Tabakalera',hour:'13:40',alt:'Una mujer con americana negra lleva el reloj cuadrado Grafito con brazalete oscuro',story:'La línea de una solapa, los cantos de un libro, la retícula de una ventana. Grafito recoge esas formas en una caja cuadrada de esquinas suaves. La luz se desplaza de eslabón en eslabón al mover la mano.'},
 {name:'Acero',size:'29,4 × 40,2 mm',strap:'Silicona bosque',price:130,place:'Zurriola',hour:'18:25',alt:'Un hombre junto al Cantábrico lleva el modelo Acero con correa verde',story:'En el extremo del paseo, el cielo y el agua tienen el mismo gris. Los pequeños soles impresos en la esfera marcan las horas. La correa verde, con relieve transversal, acompaña la curva de la muñeca.'}
]
function preset(i,label,cls='lineLink'){
 const settings={shape:i,caseFinish:0,knob:i,crownFinish:0,print:i,face:i,handColor:0,secondColor:0,printColor:0,material:i,band:i}
 return `<button class="${cls}" data-load='${JSON.stringify(settings)}' data-target="studio">${label} <span aria-hidden="true">↗</span></button>`
}
const photo=(name,alt)=>`<img loading="lazy" src="${path}${name}.jpg" alt="${alt}">`
const logo='<a class="logo" href="#inicio" aria-label="Minuto, inicio">minuto<span>.</span></a>'
export const opening=`
<header id="portada" class="chapter">
 <img class="campaign" alt="Reloj Minuto Nieve con correa coñac en la muñeca de un hombre con chaqueta marrón" fetchpriority="high" src="${path}hero.jpg">
 <nav aria-label="Principal">${logo}<div id="links"><a href="#serie">Colección</a><a href="#diario">En la muñeca</a><a href="#taller">El taller</a><a href="#cuidados">Cuidados</a></div>
 <a href="#world" id="time" aria-label="Hora mundial"></a><a class="navBuild" href="#studio">Personalizar ↗</a>
 <button id="menuToggle" aria-expanded="false" aria-controls="links">Menú</button></nav>
 <div class="lead">
 <small>Donostia　 /　 Serie 01</small>
 <h1>El tiempo,<br><em>a tu manera.</em></h1>
 <a class="paperLink" href="#serie">Descubrir la colección <span>↓</span></a>
 </div>
 <div class="heroFoot"><a href="#studio" class="heroDesign">Diseña tu reloj　↗</a>${preset(0,'01　/　Nieve','featured')}</div>
</header>
<section class="chapter editorial" id="serie">
 <div class="spread"><div><small>Colección　 /　 01 — 03</small><h2>Tres formas de llevar el tiempo.</h2></div>
 <p>Tres cajas de acero, un movimiento de cuarzo. Elige un modelo como punto de partida y cambia cada detalle hasta hacerlo tuyo.</p></div>
 <div class="showcase">${collection.map((item,i)=>`<article>
 <button class="product" data-look="${i}" aria-label="Ver ${item.name} en la muñeca">${photo('serie'+i,item.name+' · '+item.strap)}${photo(item.name.toLowerCase(),item.alt)}<small>0${i+1}</small><span>Ver en la muñeca ↗</span></button>
 <div class="between"><h3>${item.name}</h3><span>${item.price} €</span></div>
 <p>${item.size}　·　${item.strap}</p>${preset(i,'Personalizar '+item.name)}
 </article>`).join('')}</div>
</section>
<section class="chapter" id="diario" aria-label="En la muñeca" aria-roledescription="carrusel">
 ${collection.map((item,i)=>`<article ${i?'hidden':''} class="look" aria-label="${i+1} de 3">
 <figure>${photo(item.name.toLowerCase(),item.alt)}<figcaption>${item.place}　 /　 ${item.hour}</figcaption></figure>
 <div><small>En la muñeca　 /　 0${i+1}</small><h2>${item.name}<em>.</em></h2><p>${item.story}</p>${preset(i,'Llevar este modelo al estudio')}</div></article>`).join('')}
 <div class="turn"><button aria-label="Modelo anterior">←</button><span aria-live="polite">01　/　03</span><button aria-label="Modelo siguiente">→</button></div>
</section>
<section id="taller" class="chapter editorial">
 <div class="spread"><div><small>Dentro del taller　 /　 Donostia</small><h2>Entre las asas.</h2></div><p>Dieciocho milímetros separan las asas de todos los modelos. Esa pequeña decisión permite pasar del cuero al metal o a la silicona sin cambiar de reloj.</p></div>
 <figure>${photo('taller','Montaje de una correa de cuero en la caja de acero de un Minuto Nieve')}</figure>
 <div class="methods"><article><small>01　 /　 La caja</small><h3>El perfil</h3><p>La luz dibuja una línea continua sobre el bisel pulido. En los laterales, el acabado satinado suaviza el reflejo. Gira la pieza en el estudio para ver dónde se encuentran.</p></article>
 <article><small>02　 /　 La esfera</small><h3>La lectura</h3><p>En la caja circular, todos los índices están a la misma distancia del centro. En las otras dos, el recorrido de los minutos se adapta a cada esquina.</p></article>
 <article><small>03　 /　 El montaje</small><h3>El ajuste</h3><p>La corona estriada se enrosca en el lateral. Después se coloca cada mitad de la correa y se comprueba que el pasador asiente en ambas asas.</p></article></div>
</section>
<div class="studioIntro chapter"><small>Estudio　 /　 Serie 01</small><h2>Ahora, el tuyo.</h2><p>Arrastra el reloj para girarlo. Prueba los acabados y consulta el código de tu combinación con «Ver referencia».</p><a href="#guia">Consultar medidas ↓</a></div>`
export const middle=''
const measures=[
 ['Circular','Ø 38 mm','Es la caja más ancha de la serie. Su contorno se estrecha al llegar a las asas, donde empieza la correa de 18 mm.'],
 ['Cuadrada','34,4 × 34,4 mm','Una línea recta sigue el borde del puño de la camisa. Sus esquinas redondeadas dan más espacio a los índices de las diagonales.'],
 ['Alargada','29,4 × 40,2 mm','La más estrecha y la más larga. Mide de un extremo a otro de la parte plana de la muñeca para comprobar cómo apoyarán las asas.']
]
const care=[
 ['Cuero','Retira el polvo con un paño suave y seco. Si se moja, absorbe el agua sin frotar y déjalo secar a la sombra. El cuero coñac se oscurece en las zonas de mayor roce.'],
 ['Metal','Desmonta el brazalete antes de limpiarlo. Pasa un cepillo suave entre los eslabones y sécalos con un paño de microfibra. Evita las pastas de pulido sobre los acabados de color.'],
 ['Silicona','Separa la correa de la caja. Lava el relieve con agua templada y jabón neutro, aclara y deja secar por completo antes de volver a montar los pasadores.']
]
const questions=[
 ['¿Cómo mido mi muñeca?','Rodea la muñeca por encima del hueso con una tira de papel. Marca el punto en que se encuentran los extremos y mide la distancia con una regla. Las correas de la serie cubren contornos de 14 a 21 cm.'],
 ['¿Cómo cambio la correa?','Apoya el reloj boca abajo sobre una tela limpia. Desliza la pequeña palanca del pasador hacia el centro y libera un extremo. Para montar la nueva correa, encaja primero el extremo fijo, retrae la palanca y suéltala al alinear el segundo orificio. Comprueba el anclaje con un tirón suave.'],
 ['¿Puedo elegir una corona distinta de la caja?','Sí. Una corona cuadrada encaja también en una caja circular o alargada. En el estudio puedes elegir la forma y el acabado de cada pieza por separado.'],
 ['¿Puedo mojar el reloj?','La Serie 01 se presenta sin certificación de estanqueidad. Retírate el reloj antes de ducharte o nadar, aunque lleves una correa de silicona.'],
 ['¿Qué incluye la referencia?','El código recoge caja, corona, acabados, esfera, serigrafía, agujas y correa. Pulsa «Ver referencia» al final del estudio para consultarlo. El configurador es una demostración y no tramita pedidos.']
]
export const end=`
<section id="guia" class="chapter editorial"><small>Guía de proporciones　 /　 Dimensiones de caja</small><h2>Una cuestión de escala.</h2>
<div class="sizes">${measures.map(([title,size,copy],i)=>`<article><div><i style="width:${[38,34.4,29.4][i]*2.6}px;height:${[38,34.4,40.2][i]*2.6}px;border-radius:${[50,14,9][i]}%"></i></div><h3>${title}</h3><strong>${size}</strong><p>${copy}</p></article>`).join('')}</div><a class="lineLink" href="#studio">Volver a mi reloj ↑</a></section>
<section class="chapter editorial" id="world"><div><small>Hora mundial　 /　 En directo</small><h2>Cuatro ciudades.<br>Un instante.</h2><p>Elige una ciudad para poner en hora las agujas del estudio.</p><a href="#studio" class="lineLink">Ver la esfera ↑</a></div><div>${['Madrid','Nueva York','Tokio','Londres'].map((city,i)=>`<button aria-pressed="${!i}">${city}<time></time></button>`).join('')}</div></section>
<section id="cuidados" class="chapter editorial"><small>Manual de uso　 /　 01</small><h2>La vida de una correa.</h2>
<div class="methods">${care.map(([title,copy],i)=>`<article><figure>${photo('serie'+i,'Textura de la correa de '+title.toLowerCase())}</figure><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div></section>
<section class="chapter editorial" id="preguntas"><div><small>Atención　 /　 02</small><h2>Preguntas frecuentes.</h2></div><div>${questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<footer class="chapter" id="watchmaker">${logo}<div><small>La colección</small><a href="#serie">Serie 01</a><a href="#diario">En la muñeca</a><a href="#studio">Personalizar</a></div><div><small>El taller</small><a href="#taller">Proceso</a><a href="#guia">Medidas</a><a href="#cuidados">Cuidados</a></div><div><small>Donostia</small><p>Lunes a sábado · 10–20 h</p><a href="#preguntas">Preguntas frecuentes</a><a href="#inicio">Volver arriba ↑</a></div>
<div class="credits"><span>Minuto　 /　 Proyecto conceptual de relojería · Imágenes de campaña generadas con IA</span><a href="../">↖ Portfolio</a></div></footer>`
export function enhance(){
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.classList.remove('arriving')
   observer.unobserve(entry.target)
  }
 },{rootMargin:'0px 0px 80px 0px'})
 for(const article of els('.editorial article')){
  article.classList.add('arriving')
  observer.observe(article)
 }
}
const toggle=el('#menuToggle')
function menu(open){
 toggle.ariaExpanded=String(open)
 toggle.textContent=open?'Cerrar':'Menú'
 el('#links').classList.toggle('open',open)
}
toggle.onclick=()=>menu(toggle.ariaExpanded!=='true')
el('#portada').addEventListener('click',e=>{if(e.target!==toggle)menu(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&toggle.ariaExpanded==='true'){menu(false);toggle.focus()}
})
const looks=els('.look')
let slide=0
function show(n){
 slide=(n+looks.length)%looks.length
 looks.forEach((item,i)=>item.hidden=i!==slide)
 el('.turn span').textContent='0'+(slide+1)+'　/　03'
}
els('.turn button').forEach((b,i)=>b.onclick=()=>show(slide+(i?1:-1)))
els('[data-look]').forEach(b=>b.onclick=()=>{
 show(Number(b.dataset.look))
 el('#diario').scrollIntoView()
})
if(location.hash==='#360')el('#studio').scrollIntoView({behavior:'instant'})
const zones=['Europe/Madrid','America/New_York','Asia/Tokyo','Europe/London']
function times(){
 els('#world time').forEach((t,i)=>t.textContent=new Date().toLocaleTimeString('es',{timeZone:zones[i],hourCycle:'h23'}))
}
times();setInterval(times,1000)
els('#world button').forEach((b,i)=>b.onclick=()=>{
 els('#world button').forEach(x=>x.ariaPressed=String(x===b))
 el('#clock').dataset.zone=zones[i]
})
finish=(_,t)=>{
 const finish=['PL','OR','RO','NG']
 const inks=['handColor','secondColor','printColor'].map(index).join('')
 const code='M01-'+['C','Q','L'][index('shape')]+finish[index('caseFinish')]+'-'+['C','Q','L'][index('knob')]+finish[index('crownFinish')]+'-'+['N','R','S'][index('print')]+'-'+['NV','GR','AC'][index('face')]+'-'+['CU','MT','SI'][index('material')]+['CG','NG','BS','PL'][index('band')]+'-'+inks
 el('#save').textContent='Referencia '+code
 el('#save').title=t
}
}
