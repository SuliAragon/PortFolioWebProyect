import {img, choices, action, photo} from './ui.mjs'
export default {
 html:`${photo('barber',`<div class="center"><small>Triana　✦　Desde 1982</small><h1>Bruno</h1><h3>BARBER SHOP</h3><a href="#turnos" class="cta">Buscar un hueco</a></div>`)}
<section class="pad cols" id="turnos"><div><h2>El sillón es tuyo.</h2>${img('barba','Afeitado tradicional')}</div><form class="stack"><small>1 / El ritual</small>${choices('cut','Corte · 21 €|Barba · 15 €|Ambos · 32 €')}<small>2 / Tu barbero</small>${choices('who','Manu|Rafa')}<label>3 / Día de visita <input type="date" id="date" required></label><div id="hours"></div>${action('Confirmar turno')}</form></section>`,
 css:`body{--display:'Barlow Condensed';--radius:0}.cover{background:linear-gradient(#130b06a6,#130b0677),var(--image) center/cover;display:grid;place-items:center;min-height:77vh;color:var(--ink)}h1{font-size:24vw;text-transform:uppercase;line-height:.9}h3{letter-spacing:.33em;border-block:1px solid;padding:12px}.cta{margin-top:24px}img{aspect-ratio:1.6;filter:sepia(.4)}input{display:block;color-scheme:dark;margin-top:8px}#hours{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#hours button{border:1px solid;padding:8px}#hours [aria-pressed=true]{background:var(--ink);color:black}`,
 init(){
calendar('date',[0,1])
function schedule(){
 const offset=index('who')*2+index('cut')+($('#date').valueAsNumber/86400000||0)
 $('#hours').replaceChildren()
 for(let n=0;n<6;n++){
 const b=document.createElement('button')
 b.textContent=['09:00','10:30','12:00','15:00','17:00','18:30'][n]
 b.type='button';b.disabled=(n+offset)%4===0
 b.onclick=()=>all('#hours button').forEach(el=>el.ariaPressed=String(el===b))
 $('#hours').append(b)
 }
 $('#hours button:enabled').click()
}
watch(schedule)
$('form').onsubmit=e=>{e.preventDefault();finish('Turno en Bruno',selected('who')+' · '+selected('cut')+'\n'+$('#date').value+' '+selected('hours'))}
 }
}
