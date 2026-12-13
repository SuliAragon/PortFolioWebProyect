export const before="<div class=\"cover\""
export const middle=`<div class="chapter" id="trayecto"><div><small>TRIP / A–7</small><h2>¿Hasta dónde llego?</h2>El repostaje del surtidor de arriba se convierte en kilómetros según el consumo medio de tu vehículo.</div><label>Consumo en L/100 km <input type="number" value="6.5" step=".1" min="1" max="40"></label><output></output><a href="#board">Modificar repostaje ↑</a></div>`
export const end=`<div class="chapter" id="rotulo"><h2>¿Qué hay abierto?</h2><p>Elige la hora prevista de paso por Murcia.</p><input aria-label="Hora de llegada" type="time" value="08:30"><output></output><div><code>06–10 h</code><span><b>Primer café</b><br>Bocadillos de tortilla, café para llevar y una mesa alta junto al ventanal.</span></div><div><code>13–16 h</code><span><b>Menú de paso</b><br>Plato del día, opción vegetal y fruta. Puedes pedirlo preparado para llevar en la zona de tienda.</span></div><div><code>21–22 h</code><span><b>Fin de jornada</b><br>Últimos pedidos en barra y recogida de encargos antes del cierre de la cafetería.</span></div><div><code>22–06 h</code><span><b>Durante la noche</b><br>Surtidores, tienda y aseos disponibles. La cafetería vuelve a abrir a las seis.</span></div></div>
<div class="chapter" id="fleet"><h2>Tarjeta de flota</h2><p>Para autónomos y empresas de reparto, el extracto de flota agrupa los consumos por matrícula. Cada línea recoge litros, tipo de combustible, importe y fecha. El cierre se prepara el último día del mes.</p><br><p><b>¿Qué necesito para recuperar un ticket?</b><br>Anota el día, la hora aproximada, el importe y el número de surtidor. Con esos datos podemos localizar la operación.</p><p><b>¿Dónde pido factura?</b><br>Pasa por el mostrador de la tienda con el justificante y los datos de facturación.</p><p><b>¿Los precios de esta web son actuales?</b><br>Son tarifas ficticias para probar los dos calculadores. No se conectan con surtidores reales.</p><hr>RUTA 7 / 24H　 <a href="mailto:hola@ruta-7.example">hola@ruta-7.example</a>　<a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></div>`
export const css=`#trayecto{padding:6%;background:#09243a;display:grid;gap:22px}#trayecto input,#rotulo input{width:150px;margin:12px;color-scheme:dark}#trayecto output{font:bold clamp(44px,9vw,155px) monospace;color:#44f6ce;letter-spacing:-.08em}#rotulo{background:#101820;padding:8%}#rotulo output{display:block;color:#44f6ce;font:22px monospace;margin:24px 0}#rotulo>div{display:grid;grid-template-columns:30% auto;padding:18px;border:1px solid #fff3}#rotulo code{color:#44f6ce}#fleet{background:linear-gradient(90deg,#09162df5,#09162dbb),url(../img/board.jpg) center/cover;padding:9%}#fleet hr{margin-block:4rem}#unit button{border-radius:4px}`
export function enhance(){
function trip(){
 const c=+el('#trayecto input').value
 const fuel=el('#number').textContent
 const l=index('unit')?value('amount'):parseFloat(fuel)
 el('#trayecto output').textContent=c>=1&&c<=40?Math.floor(100*l/c)+' km aprox.':'Revisa el consumo'
}
new MutationObserver(trip).observe(el('#number'),{childList:true})
el('#trayecto input').oninput=trip;trip()
const time=el('#rotulo input')
time.oninput=()=>{
 const h=parseInt(time.value)
 el('#rotulo output').textContent='● Tienda y surtidores'+(h>=6&&h<22?'  ● Cafetería':'')+(h>=13&&h<16?'  ● Menú':'')
}
time.oninput()
}
