import {img, choices, range, action, photo} from './ui.mjs'
export default {
 html:`${photo('mountain',`<nav><b class="logo">▲ ATLAS</b><a href="#bitacora">Paisajes</a><a href="#ruta">Cuaderno de rutas ↓</a></nav><section><small>Guías de montaña　 /　 Jaca</small><h1>Más allá</h1><p>Pirineo occidental　　42° 34′ N</p></section>`)}
<section class="pad" id="ruta"><div class="between"><h2>Elige tu camino.</h2>${choices('route','Lagos|Crestas|Travesía')}</div>
<svg viewBox="0 0 800 200"><path id="profile"/><circle r="8"/></svg>
${range('km','Explorar el recorrido · %',0,100,35)}<div class="between"><h3></h3><span id="height"></span></div></section>
<section class="cols wrap space">${img('trail','Grupo en el sendero')}<div class="stack"><small>Grupos reducidos · Guía incluido</small><p></p>${range('group','Senderistas',1,8,2)}${action('')}</div></section>`,
 css:`body{--display:'Barlow Condensed';--button:#ff853a;--text:#111;--radius:0}.cover{background:linear-gradient(#071c3055,#071c3022),var(--image) center/cover}.cover section{text-align:center;padding:17vh 0}.cover p{margin:auto}h1{font-size:21vw;text-transform:uppercase;line-height:.95}#ruta{background:#f8f2e8;color:#182632}svg{margin:38px 0;background:repeating-linear-gradient(#18263222 0 1px,transparent 1px 25%);overflow:visible}path{fill:#ff813f44;stroke:#e56219;stroke-width:3}circle{fill:#182632}.cols img{height:46vh}`,
 init(){
watch(()=>{
 const i=index('route'),dist=[8,15,28][i],k=value('km')/100
 const ys=[[170,120,112,65,112,92,155],[190,140,75,90,25,60,158],[150,50,130,30,75,50,165]][i]
 $('#profile').setAttribute('d','M0 200 '+ys.map((y,j)=>'L'+j*800/6+' '+y).join(' ')+' L800 200')
 const j=Math.min(5,Math.floor(k*6)),y=ys[j]+(ys[j+1]-ys[j])*(k*6-j)
 $('circle').setAttribute('cx',800*k);$('circle').setAttribute('cy',y)
 $('#height').textContent=(dist*k).toFixed(1)+' km · '+Math.round(2500-y*6)+' m'
 $('h3').textContent=selected('route')+' / '+dist+' km · '+['3 h','6 h','2 días'][i]
 $('.cols p').textContent=['Una mañana entre ibones y prados.','Jornada de alta montaña para caminantes con experiencia.','Noche en refugio y regreso por el valle.'][i]
 $('#save').textContent='Ver ficha y perfil · '+eur([40,75,185][i]*value('group'))
})
save('Ficha de ruta',()=>$('h3').textContent+' · '+value('group')+' personas\n'+$('#save').textContent)
 }
}
