import {choices, range, photo} from './ui.mjs'
export default {
 html:`<nav><b class="logo">➟ RUTA 7</b><span>● Abierto 24 h</span><a href="#trayecto">Coste del viaje</a><a href="#parada">Área de descanso ↓</a></nav>
<section class="pad cols"><div><small>A–7　 /　 Murcia</small><h1>Precio por litro</h1><div id="board">${['Gasolina 95','Diésel','Gasolina 98'].map((x,i)=>`<button class="between">${x}<b>${['1,529','1,439','1,699'][i]}</b></button>`).join('')}</div><small>Tarifas de ejemplo · €/L</small></div>
<div class="pump stack"><span id="fuel"></span><strong id="number"></strong>${choices('unit','Euros|Litros')}${range('amount','Cantidad',5,100,40,5)}<meter min="0" max="100"></meter><p></p></div></section>
${photo('gasoline','<div id="parada" class="pad"><h2>Estira las piernas.</h2><p>Tienda y aseos abiertos toda la noche. Cafetería de 6 a 22 h. Aparcamiento para camiones detrás del edificio principal.</p></div>')}`,
 css:`nav{border-bottom:1px solid #fff3;color:var(--accent)}h1{font-size:4vw;margin:22px 0}#board button{width:100%;padding:12px 0;border-top:1px solid #fff3}#board b,#number{font:700 clamp(38px,5vw,110px) monospace}#board [aria-pressed=true]{color:var(--accent)}.pump{background:#e5fff8;color:#09162d;padding:4vw;border-radius:26px;--text:white;--button:#09162d}meter{width:100%;height:34px}.cover{padding:8vh 0}#parada p{background:#09162d;padding:18px}@media(max-width:800px){h1{font-size:38px}.pad{padding-block:26px}.pump{padding:24px}}`,
 init(){
let current=0
function pump(){
 const price=[1.529,1.439,1.699][current],litres=index('unit'),n=value('amount')
 all('#board button').forEach((b,i)=>b.ariaPressed=String(i===current))
 $('#fuel').textContent=all('#board button')[current].firstChild.textContent
 $('#number').textContent=litres?eur(price*n):(n/price).toFixed(2)+' L'
 $('meter').value=n
 $('.pump p').textContent=litres?n+' litros a '+price+' €/L':'Presupuesto · '+eur(n)
}
all('#board button').forEach((b,i)=>b.onclick=()=>{current=i;pump()})
watch(pump)
 }
}
