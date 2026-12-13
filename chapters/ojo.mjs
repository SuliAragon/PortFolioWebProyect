export const before="<p class=\"wrap space\">"
export const middle=`<section class="chapter" id="medidas"><h2>Leer la varilla</h2><div><button>49</button><button>19</button><button>145</button></div><output></output></section>
<div class="chapter" id="materials"><figure><img loading="lazy" src="../img/glasses.jpg" alt=""><h3>Acetato</h3>Pulimos los cantos para que se aprecie la profundidad del carey. El frente admite siluetas de líneas marcadas.<br><button data-load='{"shape":0,"color":0}' data-target="fit">Probar Atlas ↗</button></figure><figure><img loading="lazy" src="../img/eyewear.jpg" alt=""><h3>Metal</h3>La varilla delgada deja que el contorno de la lente sea protagonista. Prueba la silueta ovalada para ver el efecto.<br><button data-load='{"shape":2,"color":2}' data-target="fit">Probar Polo ↗</button></figure></div>`
export const end=`<div class="chapter" id="try"><h2>Bandeja de prueba</h2><p>Guarda varias monturas en el probador y compara sus siluetas aquí antes de probarlas en Bilbao.</p><div></div><a href="#fit">Añadir otra montura ↑</a></div>
<div class="chapter" id="optica"><b>o—o</b><p><strong>¿Puedo pasar para ajustar una patilla?</strong><br>Trae la montura al taller de Bilbao. Revisamos la bisagra y valoramos el ajuste antes de tocarla.</p><p><strong>¿Los precios incluyen las lentes?</strong><br>El precio mostrado corresponde a la montura. El presupuesto de lentes se prepara por separado.</p><p><strong>¿Cómo guardo la montura?</strong><br>Cierra las varillas y utiliza el estuche rígido. Evita apoyar directamente los cristales sobre la mesa.</p><br><a href="mailto:hola@ojo.example">hola@ojo.example</a> · Lun a sáb · 10–19 h　<a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></div>`
export const css=`#color button{border:0;border-radius:50%;width:76px;height:76px;color:white;background:#734622}#color button:nth-child(2){background:#1d308d}#color button:last-child{background:#566537}#color [aria-pressed=true]{outline:2px solid #222;outline-offset:3px}
#medidas{padding:7%;text-align:center}#medidas div{background:#192074;border-radius:80px;color:white;display:flex;justify-content:center;gap:7%;padding:1em}#medidas button{font:6vw monospace}#medidas .lit{color:#e4fa76}#medidas output{display:block;margin:32px auto;max-width:520px;min-height:110px}
#materials,#try>div{display:flex;flex-wrap:wrap;gap:30px}#materials figure,#try figure{flex:1 1 270px}#materials,#try,#optica{padding:6%}#materials img{aspect-ratio:1.55;border-radius:45%}#try{background:white}#try figure{max-width:360px;padding:24px;border:1px solid;text-align:center}#try>div{margin:28px 0}#try button{text-decoration:underline}#optica{background:#121e73;color:white}#optica b{font-size:90px}`
export function enhance(){
const notes=[["Calibre", "Ancho de una lente medido en horizontal. Compáralo con la montura que te resulta más cómoda.", "49"], ["Puente", "Distancia en milímetros entre las lentes. Una variación pequeña cambia el apoyo sobre la nariz.", "19"], ["Varilla", "Longitud de la pieza lateral desde la bisagra hasta la punta que queda detrás de la oreja.", "145"]]
els('#medidas button').forEach((b,i)=>b.onclick=()=>{
 els('#medidas button').forEach(btn=>btn.classList.toggle('lit',btn===b))
 el('#medidas output').textContent=notes[i][0]+' · '+notes[i][1]
})
el('#medidas button').click()
finish=(_,t)=>{
 const f=document.createElement('figure'),model=el('#frame').cloneNode(true)
 model.removeAttribute('id')
 const computed=getComputedStyle(el('#frame'))
 for(const k of ['--curve','--tone'])model.style.setProperty(k,computed.getPropertyValue(k))
 model.style.cssText+=';display:flex;gap:8px;align-items:center;justify-content:center'
 const remove=document.createElement('button');remove.textContent='Quitar';remove.onclick=()=>f.remove()
 f.append(model,t,document.createElement('br'),remove)
 el('#try>div').append(f);reveal(el('#try'))
}
}
