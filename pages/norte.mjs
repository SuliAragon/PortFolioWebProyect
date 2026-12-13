import {img, action} from './ui.mjs'
export default {
 html:`<div id="desk"><header><b class="logo">◉ NORTE</b><small>Rental / Madrid</small><h1>Equipo de rodaje</h1><p>Marca las piezas que necesitas y ajusta los días de alquiler.</p><label>Jornadas <select id="days">${Array.from({length:14},(_,i)=>`<option ${i===1?'selected':''}>${i+1}</option>`).join('')}</select></label><a href="#kits">Ver configuraciones ↓</a><h2></h2>${action('Revisar equipo')}</header><section>${['camera','lens','music'].map((pic,i)=>`<button aria-pressed="false">${img(pic)}<span><small>REF / 00${i+1}</small><b>${['Cuerpo full frame','Óptica fija 35 mm','Estudio con luces'][i]}</b>${[70,28,145][i]} € / día</span><em>＋</em></button>`).join('')}</section></div>
<div class="wrap space"><h3>Producción / Logística</h3><pre id="packing">CAM_01 / MALETA RÍGIDA
 ├─ Cuerpo de cámara
 ├─ Batería cargada × 2
 ├─ Tarjeta de memoria
 └─ Cargador</pre><p>Recogidas en Madrid de lunes a sábado, 09–19 h. La sala de grabación se reserva para uso en el estudio.</p></div>`,
 css:`#packing{font-size:clamp(14px,2vw,24px);color:#cab5ff;border-left:3px solid;padding-left:4%;line-height:1.75}#desk select{background:#252535;margin:0 12px;color:white}
body{--radius:4px}#desk{display:grid;grid-template-columns:37% auto;gap:4vw;padding:4vw}header{display:grid;gap:22px;align-content:center}h1{font-size:6vw}h2{font:32px monospace;margin:0;color:var(--accent)}section{display:grid;gap:16px}section button{display:grid;grid-template-columns:34% 1fr auto;align-items:center;text-align:left;gap:20px;overflow:hidden;border:1px solid #ffffff44;background:#22222b}img{height:25vh}section b{display:block;font-size:2vw;line-height:1.15;margin:12px 0}em{font:30px monospace;margin-right:18px}section [aria-pressed=true]{border-color:var(--accent);background:#37294f}.cta{background:var(--accent);color:black}@media(max-width:800px){#desk{grid-template-columns:1fr;padding:6%}header{gap:15px}h1{font-size:12vw}section b{font-size:20px}img{height:18vh}section button{gap:12px}}`,
 init(){
const equipment=all('section button')
function update(){
 const cost=equipment.reduce((a,b,i)=>a+(b.ariaPressed==='true'?[70,28,145][i]:0),0)
 $('h2').textContent=eur(cost*value('days'))
 $('#save').disabled=!cost
}
equipment.forEach(b=>b.onclick=()=>{
 b.ariaPressed=String(b.ariaPressed!=='true')
 b.querySelector('em').textContent=b.ariaPressed==='true'?'✓':'＋'
 update()
})
watch(update)
save('Lista de producción',()=>equipment.filter(b=>b.ariaPressed==='true').map(b=>b.querySelector('b').textContent).join('\n')+'\n'+value('days')+' días / '+$('h2').textContent)
 }
}
