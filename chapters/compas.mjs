export const before="<div class=\"cols pad\" id=\"clases\""
export const middle=`<div class="chapter" id="pulso"><h2>El metrónomo</h2><p>Marca el tempo, pulsa empezar y toca una nota por cada destello. La primera luz de cada grupo indica el inicio de un compás de cuatro tiempos.</p><div class="beats"><i></i><i></i><i></i><i></i></div><label>Tempo　<output>88 BPM</output><input type="range" min="40" max="180" value="88"></label><button class="cta">Empezar</button>
<style>.beats{display:flex;gap:12px;margin:32px 0}.beats i{width:clamp(48px,8vw,130px);aspect-ratio:1;border:2px solid;border-radius:50%}.beats .hit{background:#ff699d}.beats .hit:first-child{background:#421969}#pulso label{max-width:560px}</style>
<script type="module">
const root=document.querySelector('#pulso'),tempo=root.querySelector('input'),beats=[...root.querySelectorAll('i')],toggle=root.querySelector('button')
let n=0,timer
function step(){
 beats.forEach((b,i)=>b.classList.toggle('hit',i===n))
 n=(n+1)%4
 timer=setTimeout(step,60000/tempo.value)
}
toggle.onclick=()=>{
 if(timer){clearTimeout(timer);timer=null;n=0;beats.forEach(b=>b.classList.remove('hit'))}
 else step()
 toggle.textContent=timer?'Detener':'Empezar'
}
tempo.oninput=()=>root.querySelector('output').value=tempo.value+' BPM'
</script></div>
<div class="chapter" id="score"><h2>¿Te suena esta canción?</h2><p>Sigue la secuencia en el piano. Cada tecla correcta ilumina una nota. Puedes usar el teclado del ordenador.</p><div></div><output></output><a href="#piano">Al teclado ↑</a></div>`
export const end=`<div id="classes" class="chapter"><div><small>Teclas</small><h2>Piano y acompañamiento</h2><p>Empieza tocando una melodía con una mano. Cuando ya la reconozcas, añadimos los primeros acordes con la otra.</p><button data-load='{"class":0}' data-target="clases">Elegir piano ↗</button></div><div><small>Cuerdas</small><h2>Guitarra de iniciación</h2><p>Trabajamos los cambios de acorde con canciones que elijas tú. Puedes probar guitarra clásica y acústica en el aula.</p><button data-load='{"class":1}' data-target="clases">Elegir guitarra ↗</button></div><div><small>Voz</small><h2>Canto con micrófono</h2><p>Elige un estribillo, graba una primera toma y aprende a escucharte con el acompañamiento.</p><button data-load='{"class":2}' data-target="clases">Elegir canto ↗</button></div></div>
<div id="band" class="chapter"><b>♩　Aula abierta</b><p><b>¿Necesito leer partituras?</b> Puedes empezar de oído. Introducimos las figuras rítmicas con canciones que ya conoces.</p><p><b>¿Tendré que comprar instrumento?</b> Todos los instrumentos de iniciación están disponibles en el aula. Te orientamos si decides practicar también en casa.</p><p><b>¿Se puede tocar en grupo?</b> El último viernes de cada mes juntamos las aulas para preparar una canción entre todos.</p><p>Madrid　Lun a vie · 15–21 h<br><a href="mailto:hola@compas.example">hola@compas.example</a> · <a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></p></div>`
export const css=`#pulso{padding:6%;background:#fceeca;color:#421969;--button:#421969;--text:white}#pulso .beats{max-width:600px}#score{padding:6%;background:#2c1147;color:#ffdd99}#score-notes span{display:inline-block;padding:4px 6px;font:18px monospace;border-bottom:2px solid;margin:2px}#score output{display:block;margin:18px 0}
#classes{display:flex;flex-wrap:wrap}#classes div{flex:1 1 270px;padding:4%;background:linear-gradient(#240d40a8,#240d40),url(../img/keys.jpg) center/cover}#classes div:nth-child(2){background-image:linear-gradient(#240d40a8,#240d40),url(../img/music.jpg)}#classes div:last-child{background-image:linear-gradient(#240d40a8,#240d40),url(../img/band.jpg)}#classes h2{font-size:38px;margin-block:30px}#band{padding:6%}#band>b{font-size:8vw}#band p{margin-top:22px}`
export function enhance(){
const melody='AAGGHHGFFDDS SA'.replace(' ','')
let pos=0
const staff=el('#score div')
staff.innerHTML=[...melody].map(n=>'<span>'+n+'</span>').join('')
el('#piano').after(staff)
staff.className='notes';staff.id='score-notes'
staff.style.cssText='margin-top:22px;font:18px monospace'
all('#piano button').forEach((key,i)=>key.addEventListener('click',()=>{
 if(pos===melody.length){pos=0;[...staff.children].forEach(x=>x.style.background='')}
 if('ASDFGHJK'[i]===melody[pos])staff.children[pos++].style.background='#ab387a'
 el('#score output').value=pos===melody.length?'¡Estrellita! Has completado las dos frases.':'Siguiente tecla · '+melody[pos]
}))
finish=()=>{els('#classes div').forEach((x,i)=>x.style.boxShadow=i===index('class')?'inset 0 0 0 5px #fbc6ea':'');reveal(els('#classes div')[index('class')])}
}
