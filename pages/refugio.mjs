import {img, action, photo} from './ui.mjs'
export default {
 html:`${photo('cabin',`<nav><span>42° N · Benasque</span><a href="#valle">El valle</a><a href="#rooms">Las estancias</a></nav><h1>Refugio</h1><p>Ocho habitaciones entre abetos.</p><form class="row"><label>Llegada <input id="in" type="date" required></label><label>Salida <input id="out" type="date" required></label>${action('Calcular estancia')}</form>`)}
<section class="cols pad" id="rooms">${img('hotel','Habitación')}<div><div class="between" id="switch"><button>← Anterior</button><small></small><button>Siguiente →</button></div><h2></h2><p></p><h3></h3><div class="row"><a href="#in">Cambiar fechas ↑</a><button id="booking" class="cta" hidden>Elegir extras</button></div></div></section>
<div class="wrap space"><div id="reception"><h2>Las llaves y el desayuno</h2><p><time>15–22 h</time> Te esperamos en recepción. La habitación es para dos y el jardín está abierto durante toda la estancia.</p><p><time>08–11 h</time> El desayuno está incluido. Si sales temprano al monte, avisa la noche anterior.</p><p><time>Hasta las 12 h</time> Deja las llaves en el mostrador antes de salir.</p></div></div>`,
 css:`#reception{max-width:740px;margin:auto}#reception time{display:block;color:#85552b;font:italic 28px Fraunces;margin:1.2em 0 .25em}
body{--display:Fraunces;--weight:500;--radius:2px}.cover{background:linear-gradient(#071c1477,#071c1433),var(--image) center/cover;text-align:center;padding-bottom:4vw}h1{margin-top:14vh;font-size:17vw;font-style:italic}.cover p{margin:auto}form{background:#fff9ed;color:#352b22;width:fit-content;margin:12vh auto 0;padding:20px;justify-content:center}input{border:none;border-bottom:1px solid;border-radius:0}#rooms img{height:56vh}#switch{border-bottom:1px solid;padding-bottom:18px;font-size:14px}h2{margin-top:40px}@media(max-width:800px){form{width:88%;margin-top:9vh}label{width:100%;display:flex;align-items:center;justify-content:space-between}#rooms img{height:38vh}}`,
 init(){
calendar('in');calendar('out')
let nights=0,price=0
$('#booking').onclick=()=>finish('Mi estancia',$('h2').textContent+' · 2 huéspedes\n'+$('#in').value+' — '+$('#out').value+'\n'+$('h3').textContent)
function total(){
 $('#booking').hidden=!nights||!$('form').checkValidity()
 $('h3').textContent=nights?nights+' noches · '+eur(price*nights):eur(price)+' / noche'}
carousel('switch',[['hotel','Doble bosque',115,'Vistas a los abetos y cama doble.'],['bed','Suite valle',170,'Sala de lectura y balcón privado.'],['cabin','La cabaña',210,'Entrada independiente junto al sendero.']],([pic,title,n,desc],i)=>{
 $('img').src=picture(pic);$('h2').textContent=title;$('#rooms p').textContent=desc;$('#switch small').textContent='0'+(i+1)+' / 03';price=n;total()
})
$('form').oninput=()=>{
 nights=($('#out').valueAsNumber-$('#in').valueAsNumber)/86400000
 $('#out').setCustomValidity(nights<=0?'La salida debe ser posterior a la llegada':'')
 if(!(nights>0))nights=0
 total()
}
$('form').onsubmit=e=>{e.preventDefault();$('#rooms').scrollIntoView()}
 }
}
