export const before="<div class=\"wrap space\" id=\"license\""
export const middle=`<div class="chapter" id="colorlab"><h2>Color Lab.</h2><p>Selecciona un color para teñir la ilustración del generador.</p><div><button data-ink="#3331ED" style="background:#3331ED"><b>Ultramar<br>#3331ED</b></button><button data-ink="#DCFF4F" style="background:#DCFF4F"><b>Lima<br>#DCFF4F</b></button><button data-ink="#FFABE1" style="background:#FFABE1"><b>Chicle<br>#FFABE1</b></button><button data-ink="#ABFAFF" style="background:#ABFAFF"><b>Hielo<br>#ABFAFF</b></button><button data-ink="#121220" style="background:#121220"><b>Tinta<br>#121220</b></button></div></div>
<div class="chapter" id="manifest"><small>Contenido del archivo</small><p><code>24 SVG</code> <strong>Fondos vectoriales</strong><br>Seis familias de curvas en cuatro composiciones. Archivos con fondo transparente y una versión sobre color.</p><p><code>48 SVG</code> <strong>Iconos geométricos</strong><br>Pictogramas para acciones, navegación y archivos. Los trazos se ajustan desde el atributo stroke.</p><p><code>12 CSS</code> <strong>Paletas para web</strong><br>Variables CSS con color de fondo, texto, acento y superficie. Cada grupo vive en su propio archivo.</p></div>`
export const end=`<div class="chapter" id="posterLab"><div></div><article><h2>De SVG a cartel</h2><p>Prueba un giro pequeño y exporta la figura en lima. Colócala sobre una mesa de trabajo vertical, amplíala hasta que escape por dos bordes y reserva la esquina superior para el titular. El archivo conserva cada elipse por separado para que puedas recolorearla.</p><button data-load='{"twist":3,"tint":0}' data-target="twist">Probar esta composición ↗</button><h3>Formato vertical 4:5</h3><select aria-label="Resolución"><option>1080</option><option>1440</option><option>2160</option></select> px <button>Exportar cartel ↓</button></article></div>
<div class="chapter" id="studioTag">✳ PIXELWAVE / VECTORES　 <a href="mailto:hola@pixelwave.example">hola@pixelwave.example</a>　<a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></div>`
export const css=`#colorlab{padding:6%;background:#11112a}#colorlab>div{display:flex;min-height:290px;margin-top:30px;flex-wrap:wrap}#colorlab button{flex:1 1 98px;transition:flex .25s}#colorlab button:hover{flex-grow:2}#colorlab b{background:#111;color:white;padding:8px;display:inline-block;font:13px monospace}#manifest{padding:6%;font-family:monospace}#manifest p{border-top:1px solid;padding:18px 0}#manifest code{color:#dcff4f}
#posterLab{display:flex;flex-wrap:wrap;align-items:center;padding:6%;gap:5vw;background:#11112a}#posterLab>*{flex:1 1 260px}#posterLab svg{animation:none}#posterLab button:last-child{display:block;color:#dcff4f;margin-top:20px}#studioTag{padding:3vw;font:15px monospace}`
export function enhance(){
let ink
function poster(){
 const node=el('#print').cloneNode(true)
 node.removeAttribute('id')
 node.setAttribute('viewBox','-180 -255 360 450')
 const w=Number(el('#posterLab select').value)
 node.setAttribute('width',w);node.setAttribute('height',w*1.25)
 if(ink)node.querySelectorAll('ellipse').forEach(e=>e.setAttribute('stroke',ink))
 node.insertAdjacentHTML('afterbegin','<rect x="-180" y="-255" width="360" height="450" fill="#222157"/><text x="-160" y="-205" font-size="32" fill="white" font-family="sans-serif">Pixelwave / 01</text>')
 node.style.height='auto'
 el('#posterLab div').replaceChildren(node)
}
els('#colorlab button').forEach(b=>b.onclick=()=>{ink=b.dataset.ink;poster();reveal(el('#posterLab'))})
el('#posterLab select').onchange=poster
el('#posterLab button:last-child').onclick=()=>download('cartel.svg',el('#posterLab svg').outerHTML)
new MutationObserver(poster).observe(el('#print'),{childList:true})
poster()
finish=(_,txt)=>{el('#manifest small').textContent='Selección de prueba · '+txt;reveal(el('#manifest'))}
}
