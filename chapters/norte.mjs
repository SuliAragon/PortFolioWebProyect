export const before="<div class=\"wrap space\">"
export const middle=`<div class="chapter" id="kits"><h2>Partir de un kit</h2><button><strong>＋ Entrevista</strong><code>98 €/día</code><span>Cuerpo y óptica de 35 mm. Pensado para un plano medio con luz del lugar y sonido aportado por producción.</span></button><button><strong>＋ Pieza musical</strong><code>215 €/día</code><span>Cámara y estudio con iluminación. Trae tu propia óptica para conservar el carácter visual del proyecto.</span></button><button><strong>＋ Set completo</strong><code>243 €/día</code><span>Combina cuerpo, óptica y sala con luces. Reservamos un tramo inicial para pruebas de encuadre.</span></button></div>
<div class="chapter" id="storage"><h2>Capacidad de rodaje</h2><p>Calcula el volumen de vídeo a tasa constante y añade un 20 % de margen. La estimación usa gigabytes decimales y no incluye copias de seguridad.</p><label>Minutos <input type="number" value="90" min="1" max="600"></label><label>Mbps <select><option>50</option><option selected>100</option><option>400</option><option>600</option></select></label><div></div><output></output></div>`
export const end=`<div class="chapter" id="callSheet"><div><h2>Set 01</h2><p>Antes de rodar puedes montar la cámara con las ópticas que traigas, comprobar el encuadre y revisar la señal en el monitor de la sala. Envía al equipo una planta de cámara si quieres encontrar el fondo colocado a tu llegada.</p><p>Al devolver el equipo, recuerda traer tapas, cargador, baterías y maleta con los accesorios que constan en la hoja de salida.</p>Madrid　/　Lun a sáb · 09–19 h<br><a href="mailto:hola@norte.example">hola@norte.example</a> · <a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></div></div>`
export const css=`#kits,#storage{padding:6%;font-family:monospace}#kits button{display:grid;grid-template-columns:1fr auto;width:100%;padding:22px;border:1px solid #686474;text-align:left}#kits strong{font-size:20px}#kits span{grid-column:1/-1;color:#ccc;margin-top:12px}#storage{background:#c7affb;color:#13101f}#storage h2{color:inherit}#storage label{display:inline-block;margin:16px 10px 16px 0}#storage input{width:110px}#storage div{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px}#storage i{background:#17171e;width:38px;height:48px;clip-path:polygon(25% 0,100% 0,100% 100%,0 100%,0 20%)}#callSheet{background:linear-gradient(90deg,#140f1af0,#1a111980),url(../img/film.jpg) center/cover;padding:10% 7%}#callSheet p{margin-block:20px}`
export function enhance(){
els('#kits button').forEach((b,i)=>b.onclick=()=>{
 all('#desk section button').forEach((x,j)=>{if((x.ariaPressed==='true')!==[true,i!==1,i!==0][j])x.click()})
 reveal(el('#desk'))
})
function storage(){
 const m=el('#storage input'),g=Math.ceil(m.value*el('#storage select').value*60*1.2/8000)
 const cards=m.validity.valid?Math.ceil(g/128):0
 el('#storage div').innerHTML='<i></i>'.repeat(cards)
 el('#storage output').value=cards?g+' GB / '+cards+' tarjetas de 128 GB':'Indica entre 1 y 600 minutos'
}
el('#storage').oninput=storage;storage()
$('#save').textContent='Descargar inventario CSV'
finish=()=>download('norte.csv','Equipo;Jornadas;Tarifa diaria EUR\n'+all('#desk section button').flatMap((b,i)=>b.ariaPressed==='true'?[b.querySelector('b').textContent+';'+value('days')+';'+[70,28,145][i]]:[]).join('\n'))
}
