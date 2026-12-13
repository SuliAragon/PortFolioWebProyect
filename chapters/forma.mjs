export const before="<section class=\"pad cols\" id=\"taller\""
export const middle=`<section class="chapter" id="ejemplos"><small>Archivo de proyectos / F—01</small><h2>¿Dónde va a vivir?</h2><div><figure><img loading="lazy" src="../img/shelf.jpg" alt=""><small>F.01　/　Bajo la ventana</small><h3>Aparador de lectura</h3>Una composición baja de dos módulos. Deja libre la pared superior para el arte y las baldas a la altura de la mano.<br><button data-load='{"wide":160,"high":80,"shelves":1,"wood":0}' data-target="studio">Cargar 160 × 80 cm ↗</button></figure><figure><img loading="lazy" src="../img/shelf2.jpg" alt=""><small>F.02　/　Biblioteca</small><h3>Una pared de libros</h3>Tres cuerpos de nogal y cinco divisiones interiores. Pensada para combinar colecciones de bolsillo y novela.<br><button data-load='{"wide":240,"high":210,"shelves":5,"wood":1}' data-target="studio">Cargar 240 × 210 cm ↗</button></figure><figure><img loading="lazy" src="../img/woodshop.jpg" alt=""><small>F.03　/　Rincón de trabajo</small><h3>Archivo abierto</h3>Una columna de fresno junto al escritorio. El acabado claro deja que el conjunto se funda con la pared.<br><button data-load='{"wide":80,"high":180,"shelves":4,"wood":2}' data-target="studio">Cargar 80 × 180 cm ↗</button></figure></div></section>
<div class="chapter" id="material"><div><div style="background-color:#b88650"></div><h3>Roble</h3>Poros marcados y tonos miel. Lo combinamos con paredes claras y tiradores de latón.</div><div><div style="background-color:#704228"></div><h3>Nogal</h3>Veta oscura y dibujo irregular. Elegimos tableros consecutivos para continuar las líneas entre cuerpos.</div><div><div style="background-color:#d4b992"></div><h3>Fresno</h3>Fibra larga y fondo pálido. El aceite incoloro mantiene el tono natural en muebles junto a ventanas.</div></div>`
export const end=`<div class="chapter" id="galga"><small>Forma　/　Cuaderno técnico　02</small><h2>¿Cabe en el hueco?</h2><p>Mide entre paredes a tres alturas, en centímetros. El dibujo de arriba usa el ancho del mueble, aquí comprobamos el espacio libre.</p>
<div id="alcove"><label>Arriba<input type="number" step=".1" min="1" max="900" value="184"></label><label>Centro<input type="number" step=".1" min="1" max="900" value="183"></label><label>Abajo<input type="number" step=".1" min="1" max="900" value="181"></label></div><output aria-live="polite"></output><a href="#studio">Corregir el plano ↑</a></div>
<div class="chapter" id="arana"><h2>El rincón de Arana</h2><p>Una familia de Vitoria quería liberar el suelo del salón sin perder sitio para los discos. Usamos el ancho del sofá como referencia y repartimos los vinilos en módulos bajos. La primera balda queda a la altura del brazo para apoyar un libro.</p><address>FORMA · Taller de Vitoria<br>Lun a vie · 09–18 h<br><a href="mailto:hola@forma.example">hola@forma.example</a></address><a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></div>`
export const css=`#ejemplos{background:#eeeadd;color:#343a29;padding:7vw 5%}#ejemplos h2{margin-top:1rem}#ejemplos>div,#material{display:grid;grid-template-columns:repeat(3,1fr);gap:3vw}#ejemplos img{height:22vw;margin-bottom:16px}#material{padding:6%}#material>div>div{height:9vw;background:repeating-linear-gradient(5deg,#0002,transparent 4px)}
#wood button{border:0;border-bottom:4px solid transparent}#wood button[aria-pressed=true]{border-color:#e3b880;background:none;color:inherit}
#galga{background:#ece8dc;color:#343a29;padding:7%}#galga h2{margin-top:1rem}#alcove{max-width:680px;background:repeating-linear-gradient(90deg,transparent 0 15px,#3331 16px);border:solid #735435;border-width:9px 16px 0;padding:20px;margin-block:30px}#alcove label{display:flex;align-items:center;gap:10px;font:16px monospace}#alcove label:before{content:'↔';font-size:30px}#alcove label:after{content:'';border-bottom:1px dashed;flex:1}#alcove input{width:100px;margin:6px;padding:8px;background:white}#galga output{display:block;font:500 clamp(22px,3vw,40px) Fraunces;margin-bottom:24px}
#arana{padding:8%;background:linear-gradient(90deg,#181c12ef,#181c1277),url(../img/wood.jpg) center/cover}#arana address{margin-block:4rem;font:16px monospace}
@media(max-width:760px){#ejemplos>div,#material{grid-template-columns:1fr;gap:36px}#ejemplos img{height:230px}#material>div>div{height:72px}}`
export function enhance(){
const measure=()=>{
 const gaps=els('#alcove input').map(x=>x.valueAsNumber)
 const diff=Math.min(...gaps)-value('wide')
 el('#galga output').textContent=!gaps.every(n=>n>0&&n<=900)?'Introduce las tres medidas.':(diff>0?'Holgura mínima de '+diff.toLocaleString('es-ES',{maximumFractionDigits:1})+' cm':diff===0?'Sin margen de montaje':'Sobran '+(-diff).toLocaleString('es-ES',{maximumFractionDigits:1})+' cm de mueble')+' · Ancho del diseño '+value('wide')+' cm'
}
el('#alcove').oninput=measure
document.addEventListener('input',measure)
measure()
finish=()=>{
 const plan={wide:value('wide'),high:value('high'),shelves:value('shelves'),wood:index('wood')}
 localStorage.setItem('forma.plan',JSON.stringify(plan))
 $('#save').textContent='Guardado en este navegador ✓'
}
const last=JSON.parse(localStorage.getItem('forma.plan')||'null')
if(last){
 for(const k of ['wide','high','shelves']){el('#'+k).value=last[k];el('#'+k).dispatchEvent(new Event('input',{bubbles:true}))}
 els('#wood button')[last.wood].click()
}
for(const type of ['input','choice'])document.addEventListener(type,()=>$('#save').textContent='Guardar diseño')
}
