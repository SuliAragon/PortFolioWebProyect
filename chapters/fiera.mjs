export const before="<div class=\"pad three\" id=\"plans\""
export const middle=`<div id="zones" class="chapter"><div style="background-image:linear-gradient(0deg,#000e,transparent),url(../img/training.jpg)"><small>Fuerza</small><h2>Plataformas y peso libre</h2><p>Sesiones en grupos pequeños con una parte técnica y tiempo de práctica individual. El entrenador presenta la sesión junto a las plataformas.</p></div><div style="background-image:linear-gradient(0deg,#000e,transparent),url(../img/gym.jpg)"><small>Movilidad</small><h2>Sala de suelo</h2><p>Un espacio sin máquinas para seguir la clase con esterillas, bloques y bandas. El material se recoge junto a la entrada.</p></div><div style="background-image:linear-gradient(0deg,#000e,transparent),url(../img/cycle.jpg)"><small>Exterior</small><h2>Grupo de carrera</h2><p>Una vez al mes cambiamos la sala por el paseo marítimo. El grupo sale de recepción y vuelve junto al club.</p></div></div>
<div class="chapter" id="reloj"><h2>Reloj de intervalos</h2><p>Configura tus rondas y deja el cronómetro a la vista. Cada vuelta alterna un tramo activo y una pausa.</p><div class="row"><label>Actividad <select><option>30</option><option>45</option><option>60</option></select> s</label><label>Pausa <select><option>15</option><option>20</option><option>30</option></select> s</label><label>Rondas <select><option>4</option><option>6</option><option>8</option></select></label></div><output>30 s</output><p role="status">Ronda 1 de 4</p><div class="row"><button class="cta">Iniciar</button><button>Reiniciar</button></div>
<style>#reloj .row{margin-top:24px}#reloj output{display:block;font:800 clamp(90px,14vw,230px)/1 'Barlow Condensed'}#reloj select{color:#111;background:white}</style>
<script type="module">
const root=document.querySelector('#reloj'),[start,reset]=root.querySelectorAll('button'),controls=[...root.querySelectorAll('select')]
let elapsed=0,from=0,timer
function stop(){if(timer)elapsed+=performance.now()-from;clearInterval(timer);timer=null}
function render(){
 const [a,b,n]=controls.map(x=>+x.value),sec=Math.floor((elapsed+(timer?performance.now()-from:0))/1000),round=Math.floor(sec/(a+b)),offset=sec%(a+b)
 const done=sec>=n*(a+b)-b
 root.querySelector('output').textContent=done?'Fin':(offset<a?a-offset:a+b-offset)+' s'
 root.querySelector('[role=status]').textContent=done?'Sesión completada':(offset<a?'Actividad':'Pausa')+' · Ronda '+(round+1)+' de '+n
 if(done){stop();start.disabled=true}
 start.textContent=timer?'Pausar':elapsed?'Continuar':'Iniciar'
}
reset.onclick=()=>{stop();elapsed=0;start.disabled=false;render()}
controls.forEach(c=>c.onchange=reset.onclick)
start.onclick=()=>{if(timer)stop();else{from=performance.now();timer=setInterval(render,150)}render()}
render()
</script></div>`
export const end=`<div class="chapter" id="training"><h2>Tu semana</h2><p>Toca las clases del horario para añadirlas aquí. Toca una sesión para retirarla.</p><div></div><b></b><output></output><a href="#agenda">+ Añadir sesión</a></div>
<div class="chapter" id="clubInfo"><p><b>¿Dónde empieza la visita?</b> En recepción. Si es tu primera vez, llega diez minutos antes para conocer las salas y guardar tus cosas.</p><p><b>¿Qué necesito para el vestuario?</b> Hay duchas y taquillas de uso diario. Trae tu candado y tu toalla.</p><p><b>¿Puedo cambiar de plan?</b> Puedes pedir un cambio antes del siguiente mes y conservar tu ficha de socio.</p><h2>/// A CORUÑA</h2>Todos los días · 06–23 h　<a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></div>`
export const css=`#zones{display:flex;flex-wrap:wrap}#zones div{flex:1 1 270px;background-size:cover;padding:28vh 4% 4%}#zones h2{color:#eeff00;font-size:43px}#reloj{padding:7%;background:#eeff00;color:#111;--button:#111;--text:white}#training,#clubInfo{padding:6%}#training button{display:inline-block;font:800 28px 'Barlow Condensed';padding:16px;margin:6px;background:#eeff00;color:#121212;transform:skewX(-6deg)}#training output{display:block;font:800 38px 'Barlow Condensed';margin-block:28px}#clubInfo{background:#292929}#clubInfo h2{margin-top:50px}`
export function enhance(){
const week=new Set()
function render(){
 el('#training div').replaceChildren()
 for(const n of week){
 const b=document.createElement('button');b.textContent=n+' ×'
 b.onclick=()=>{week.delete(n);render()}
 el('#training div').append(b)
 }
 el('#training output').value=week.size*45+' MIN / SEMANA'
}
finish=(title,t)=>{
 if(title==='Pase de prueba')week.add(t.split('\n')[0])
 else el('#training b').textContent=t
 render();reveal(el('#training'))
}
render()
}
