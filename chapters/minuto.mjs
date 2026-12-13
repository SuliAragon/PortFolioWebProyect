export const before="<div class=\"cols pad\" id=\"detail\""
export const middle=`<div class="chapter" id="serie"><div><div style="background:#282828"></div><small>02 / Grafito</small><h3>Negro sobre negro</h3>La caja pulida dibuja una línea de luz entre la correa y la esfera. La aguja roja marca los segundos.<br><button data-load='{"face":1,"band":1}' data-target="clock">Montar Grafito ↗</button></div><div><div style="background:#fff"></div><small>01 / Nieve</small><h3>Esfera blanca y cuero</h3>La esfera clara contrasta con una correa de tono cálido. Es la combinación con la que empezó la serie.<br><button data-load='{"face":0,"band":0}' data-target="clock">Montar Nieve ↗</button></div><div><div style="background:#acb4b1"></div><small>03 / Acero</small><h3>Gris y verde bosque</h3>Una esfera de tono frío con una correa de color profundo. Las dos piezas se pueden elegir por separado.<br><button data-load='{"face":2,"band":2}' data-target="clock">Montar Acero ↗</button></div></div>`
export const end=`<div class="chapter" id="world"><h2>La misma hora, otro lugar.</h2><p>Elige una ciudad. Las agujas de la Serie 01 seguirán su hora local.</p><div><button>Madrid<time></time></button><button>Nueva York<time></time></button><button>Tokio<time></time></button><button>Londres<time></time></button></div><a href="#clock">Ver la esfera ↑</a></div>
<div class="chapter" id="watchmaker"><h2>El banco de trabajo</h2><p>Antes de entregar cada pieza comprobamos la alineación de las agujas, ajustamos la hora y revisamos el cierre de la correa. Anotamos el acabado de la caja en la tarjeta de la serie para que puedas localizar una correa compatible más adelante.</p><p><b>Ajustes.</b> Puedes pasar por la tienda de Donostia con el reloj para probar otra longitud o revisar el cierre.</p><p><b>Recambios.</b> Indica el acabado y la anchura entre asas. La Serie 01 utiliza el mismo ancho en sus tres versiones.</p><p><b>Regalo.</b> Preparamos el reloj en una caja individual con la correa elegida y una tarjeta sin precio.</p><p>Donostia · Lun a sáb · 10–20 h<br><a href="mailto:hola@minuto.example">hola@minuto.example</a>　<a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></p></div>`
export const css=`#serie{background:#e2e1de;padding:7%;display:flex;gap:36px;flex-wrap:wrap}#serie>div{flex:1 1 235px}#serie>div>div{border:10px double #a8a6a0;width:130px;aspect-ratio:1;border-radius:50%;margin-bottom:26px}#band button:before{content:'';display:block;width:10px;height:20px;background:#945121;margin-right:8px}#band button:nth-child(2):before{background:#333}#band button:last-child:before{background:#27493d}
#world{padding:7%;background:#171717;color:#fff}#world div{margin-block:24px}#world button{display:flex;justify-content:space-between;font-size:clamp(18px,3vw,44px);width:100%;padding-block:14px;border-bottom:1px solid #777}#world time{font-variant-numeric:tabular-nums}#world button[aria-pressed=true]{color:#ff9367}#watchmaker{background:linear-gradient(90deg,black,#12121266),url(../img/timepiece.jpg) center/cover;color:white;padding:10% 6%}`
export function enhance(){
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
 const code='M01-'+['NV','GR','AC'][index('face')]+'-'+['CG','NG','BS'][index('band')]
 el('#save').textContent='Referencia '+code
 el('#save').title=t
}
}
