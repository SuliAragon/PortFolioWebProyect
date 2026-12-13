import {action, photo} from './ui.mjs'
export default {
 html:`<header class="wrap center"><small>Salamanca　 /　 Librería independiente　 /　 Nº 07</small><h1>Pliego</h1></header>
<div class="wrap between"><h2>La mesa del mes</h2><a href="#librero">¿Qué leo?</a><a href="#agenda">Agenda</a><button id="saves">Mi lista (0)</button></div>
<section class="wrap three">${['Un río de tinta','Las estaciones','Cuaderno del sur'].map((x,i)=>`<button><div class="jacket"><small>Ediciones Pliego</small><h3>${x}</h3><span>${['≋','✳','◒'][i]}</span></div>${['Narrativa','Poesía','Viaje'][i]}　 /　Leer un fragmento ↗</button>`).join('')}</section>
${photo('library','<section class="pad"><h2>Club de los jueves</h2><p>El último jueves del mes a las 19 h movemos las mesas para leer juntos. Entrada libre hasta completar las doce sillas.</p></section>')}
<dialog><button aria-label="Cerrar">×</button><h2></h2><p></p>${action('','keep')}</dialog>`,
 css:`body{--display:Fraunces;--weight:500;--radius:0}header{padding:26px 0;border-bottom:5px double}h1{font-size:15vw;line-height:.95}.between{margin-block:34px}.between h2{margin:0;font-size:32px}.between button{text-decoration:underline}.three{padding-bottom:80px}.jacket{width:85%;max-width:320px;margin:0 auto 24px;aspect-ratio:3/4;background:#24534a;color:#ffe9bc;padding:10%;box-shadow:inset 9px 0 #0002,7px 10px 12px #362a1d44;text-align:left;transition:.3s}.three button:hover .jacket{transform:rotate(-4deg)}button:nth-child(2) .jacket{background:#bd4a2d}button:nth-child(3) .jacket{background:#343351}.jacket h3{font-size:clamp(28px,3vw,54px);font-style:italic}.jacket span{font-size:90px;line-height:1}.cover section{background:#23160577}dialog p{font:italic 24px/1.5 Fraunces;margin:30px 0}`,
 init(){
const books=all('.three button'),saved=new Set()
books.forEach((b,i)=>b.onclick=()=>{
 const title=b.querySelector('h3').textContent
 $('dialog h2').textContent=title+' · '+[19,16,22][i]+' €'
 $('dialog p').textContent=['«La carta cruzó el río en el bolsillo de un pescador que nunca aprendió a leer.»','«En octubre guardo el verano entre dos páginas de un libro prestado.»','«Fuimos al sur con un mapa antiguo. Al llegar, el mar había cambiado de sitio.»'][i]
 $('#keep').textContent=saved.has(title)?'Quitar de mi lista':'Añadir a mi lista'
 $('#keep').onclick=()=>{
 if(saved.has(title))saved.delete(title);else saved.add(title)
 $('#saves').textContent='Mi lista ('+saved.size+')'
 $('dialog').close()
 }
 $('dialog').showModal()
})
$('dialog button').onclick=()=>$('dialog').close()
$('#saves').onclick=()=>finish('Mi lista de lectura',[...saved].join('\n')||'Abre un libro para añadirlo a tu lista.')
 }
}
