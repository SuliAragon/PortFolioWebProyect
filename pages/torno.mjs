import {img, range, action} from './ui.mjs'
export default {
 html:`<nav><b class="logo">Torno ◉</b><span>Escuela de cerámica · Granada</span><a href="#esmaltes">Esmaltes</a></nav>
<section class="wrap"><h1>Manos al barro.</h1><div class="grid">${img('clay','Modelado en torno')}<div><small>Próximos talleres</small><h2>Esta semana</h2><div id="week"></div></div></div></section>
<section class="pad cols" id="session"><div class="stack"><h2></h2><p></p><strong id="spots"></strong>${range('group','Plazas',1,6,1)}${action('')}</div>${img('art','Piezas esmaltadas')}</section>
<div class="space wrap"><h2>Del barro a la primera taza</h2><p id="arcilla">En tu primera visita, te enseñamos el gesto y trabajamos a tu lado. Al final del taller firmarás la base con tus iniciales. La pieza se queda a secar en la estantería del estudio antes de pasar por el horno.</p><div id="sello">Recogida<br>en 3 semanas</div></div>`,
 css:`.space.wrap:has(#arcilla){text-align:center}#arcilla{margin:auto;line-height:1.9}#sello{border:4px double;border-radius:50%;width:180px;padding:24px 0;margin:32px auto 0;transform:rotate(-9deg);font:italic 22px Fraunces}
body{--display:Fraunces;--weight:500}h1{font-size:12vw;font-style:italic;margin-bottom:3vw}.grid{display:grid;grid-template-columns:52% 43%;align-items:center;gap:5%}.grid img{height:54vh;border-radius:45% 45% 0 0}.grid h2{margin-top:12px}#week button{width:100%;text-align:left;border-top:1px solid;padding:18px 0}#week [aria-pressed=true]{font-weight:bold;background:#ffffff20}#session{margin-top:5vw;background:var(--ink);color:var(--paper);--button:#b44c30;--text:#fff}#session img{border-radius:50%;aspect-ratio:1}@media(max-width:800px){.grid{grid-template-columns:1fr;gap:24px}.grid img{height:33vh}}`,
 init(){
const days=[2,4,6],now=new Date()
$('section h2').textContent='Próximas fechas'
const names=['Taza a mano','Iniciación al torno','Esmaltado']
days.forEach((day,i)=>{
 const b=document.createElement('button'),date=new Date()
 date.setDate(now.getDate()+((day-now.getDay()+7)%7||7))
 b.textContent=date.toLocaleDateString('es',{weekday:'short',day:'numeric',month:'short'})+'　 /　'+names[i]+' ↘'
 $('#week').append(b)
 b.onclick=()=>{
 all('#week button').forEach(el=>el.ariaPressed=String(el===b))
 $('#group').max=[6,3,4][i]
 $('#group').oninput()
 if(document.activeElement===b)$('#session').scrollIntoView()
 refresh()
 }
})
function refresh(){
 const i=index('week')
 $('#session h2').textContent=names[i]
 $('#session p').textContent=['17 h · Pellizca y alisa una taza con asa.','18 h · Centra el barro y levanta un cuenco.','11 h · Prueba óxidos y baños de color.'][i]
 $('#spots').textContent=$('#group').max+' plazas disponibles · Material incluido'
 $('#save').textContent='Elegir taller · '+eur(value('group')*[39,59,32][i])
}
$('#week button').click()
watch(refresh)
save('Taller de cerámica',()=>selected('week')+' · '+value('group')+' plazas\n'+$('#save').textContent)
 }
}
