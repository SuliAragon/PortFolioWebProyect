import {img, choices, action} from './ui.mjs'
export default {
 html:`<header class="between"><b class="logo">♩ Compás</b><a href="#pulso">Metrónomo</a><a href="#clases">Escuela de música ↘</a></header>
<section class="wrap center"><small>Prueba el instrumento · Usa las teclas A S D F G H J K</small><h1>Toca algo.</h1><div id="piano">${['Do','Re','Mi','Fa','Sol','La','Si','Do'].map((note,i)=>`<button><small>${'ASDFGHJK'[i]}</small>${note}</button>`).join('')}</div><div class="row"><button id="listen">▶ Escuchar mi melodía</button><button id="clear">Borrar</button><output></output></div></section>
<div class="cols pad" id="clases">${img('music','Aula de instrumentos')}<div><h2>Tu primera clase</h2><p>50 minutos a solas con tu profesor en Madrid. En el aula tenemos instrumentos para empezar hoy.</p>${choices('class','Piano · 30 €|Guitarra · 26 €|Canto · 28 €')}${action('Ver el aula')}</div></div>`,
 css:`body{--display:'Space Grotesk'}header{padding:30px 6%}h1{font-size:14vw;color:var(--accent);margin-bottom:20px}#piano{display:flex;gap:5px;margin:auto;max-width:950px}#piano button{position:relative;background:var(--ink);color:var(--paper);height:32vh;flex:1;display:grid;align-content:end;gap:12px;padding-bottom:22px;border-radius:4px 4px 14px 14px;box-shadow:0 7px #d889bc}#piano button:not(:nth-child(3)):not(:nth-child(7)):not(:last-child):after{content:'';position:absolute;top:0;right:-30%;width:55%;height:52%;background:#220e35;z-index:1;border-radius:0 0 5px 5px}#piano .on{background:#f891cf;transform:translateY(5px)}.row{justify-content:center;margin:32px auto}.row button{text-decoration:underline}#clases{background:#fbc6ea;color:#361344;--button:#361344;--text:white}#class{margin-block:24px}`,
 init(){
let audio,notes=[]
const keys=all('#piano button')
function play(i,record=true){
 audio??=new AudioContext()
 const osc=audio.createOscillator(),gain=audio.createGain()
 osc.frequency.value=261.63*2**([0,2,4,5,7,9,11,12][i]/12)
 gain.gain.value=.14;gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.7)
 osc.connect(gain).connect(audio.destination);osc.start();osc.stop(audio.currentTime+.8)
 keys[i].classList.add('on');setTimeout(()=>keys[i].classList.remove('on'),200)
 if(record){notes=[...notes,i].slice(-16);$('output').value=notes.length+' / 16';$('#listen').disabled=false}
}
keys.forEach((b,i)=>b.onclick=()=>play(i))
document.onkeydown=e=>{if(!e.target.matches("input,textarea,select")&&!e.metaKey&&!e.ctrlKey&&!e.repeat&&e.key.length===1){const i='asdfghjk'.indexOf(e.key);if(i>=0)keys[i].click()}}
$('#listen').disabled=true
$('#listen').onclick=()=>notes.forEach((n,i)=>setTimeout(()=>play(n,false),320*i))
$('#clear').onclick=()=>{notes=[];$('output').value='';$('#listen').disabled=true}
save('Primera clase',()=>selected('class')+' · 50 minutos')
 }
}
