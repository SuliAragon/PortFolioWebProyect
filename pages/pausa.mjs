import {img, choices, action} from './ui.mjs'
export default {
 html:`<div class="bar">${img('coffee','Barra de café')}<section class="stack"><small>Oviedo　/　 Tostamos los martes</small><h1>Pausa<span>.</span></h1><p>Un café para cada manera de empezar el día.</p><a href="#brew">Ver la carta ↓</a><a href="#filtro">Preparar un filtro en casa</a></section></div>
<section class="pad cols" id="brew"><div class="center"><div id="cup"></div><h2></h2><p id="taste"></p></div><div class="stack"><small>La barra</small>${choices('drink','Espresso|Flat white|Filtro V60')}<div><p>Tazas</p><div id="count" style="margin-top:12px">${[1,2,3,4,5].map(n=>`<button aria-label="${n===1?'Una taza':n+' tazas'}">${n}</button>`).join('')}</div></div>${action('')}</div></section>
<div class="bar"><section class="pad"><h2>En casa</h2><p class="ratio">15 g <i>/</i> 250 ml</p><p>Para el primer filtro, pesa el café justo antes de moler. Si la taza queda demasiado ligera, prueba una molienda algo más fina en el siguiente.</p><p>Cierra bien la bolsa y guarda el grano en un armario seco.</p></section>${img('tea','Café con leche')}</div>`,
 css:`.ratio{font:italic 4vw Fraunces;border-block:1px solid;padding:18px 0}.ratio i{color:#b07341}#count{display:flex;gap:14px}#count button{border:2px solid;width:34px;height:30px;border-radius:3px 3px 14px 14px;position:relative}#count button:after{content:"";position:absolute;right:-10px;top:3px;width:7px;height:11px;border:2px solid;border-left:none;border-radius:0 50% 50% 0}#count .filled{background:#613315;color:white}#count .filled:after{color:#613315}@media(max-width:700px){.ratio{font-size:32px}}
body{--display:Fraunces;--weight:500}.bar{display:grid;grid-template-columns:45% 55%;align-items:center}.bar img{height:74vh}.bar .stack{padding:6vw}h1{font-size:13vw;font-style:italic}h1 span{color:#cb4a22}#brew{background:#e8c99e}#cup{width:160px;height:120px;border:6px solid;border-radius:4px 4px 54px 54px;position:relative;margin:0 auto 34px;background:linear-gradient(to top,#492418 var(--level),#fef5da var(--level));transition:height .4s}#cup:after{content:'';position:absolute;left:100%;top:10%;width:45px;height:55%;border:6px solid;border-radius:0 40px 40px 0}@media(max-width:800px){.bar{display:flex;flex-direction:column}.bar img{height:40svh}h1{font-size:23vw}.bar .stack{padding:38px 6%}}`,
 init(){
let cups=1
all('#count button').forEach((b,i)=>b.onclick=()=>{
 cups=i+1
 document.dispatchEvent(new Event('choice'))
})
watch(()=>{
 all('#count button').forEach((b,i)=>{
  b.classList.toggle('filled',i<cups)
  b.setAttribute('aria-pressed',i+1===cups)
 })
 const i=index('drink')
 $('#cup').style.setProperty('--level',[80,29,94][i]+'%')
 $('#cup').style.height=[68,122,160][i]+'px'
 $('h2').textContent=selected('drink')
 $('#taste').textContent=['30 ml · Cacao y ciruela','160 ml · Doble espresso y leche sedosa','250 ml · Floral y ligero'][i]
 $('#save').textContent='Ver acompañamientos · '+eur([2,3.2,4][i]*cups)
})
save('Nota de barra',()=>cups+' × '+selected('drink')+' · '+$('#save').textContent)
 }
}
