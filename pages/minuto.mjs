import {opening} from '../chapters/minuto.mjs'
import {choices, action} from './ui.mjs'
const option=(title,id,values)=>`<fieldset><legend>${title}</legend>${choices(id,values)}</fieldset>`
const finishes='Plata|Oro|Oro rosa|Negro'
const palette={Negro:'#161716',Blanco:'#faf4e5',Plata:'#929da8',Oro:'#c38b24','Oro rosa':'#cf826a',Rojo:'#e63c24',Azul:'#2458bd',Verde:'#23745c'}
function swatches(title,id){
 const colors=id==='secondColor'?{Rojo:palette.Rojo,...palette}:{Auto:'',...palette}
 return `<fieldset class="inks"><legend>${title} <output id="${id}Name"></output></legend><div class="choices" id="${id}">${Object.entries(colors).map(([name,hex],i)=>`<button type="button" aria-pressed="${i===0}" title="${name}" data-ink="${hex}" style="--ink:${hex||'linear-gradient(135deg,#fff 50%,#222 50%)'}"><span>${name}</span></button>`).join('')}</div></fieldset>`
}
const arrow='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12h17M13 5l7 7-7 7"/></svg>'
export default {
 html:`<script src="../relojes/three.min.js"></script><script src="../relojes/visor.js"></script>${opening}
<section id="studio">
 <div id="clock" tabindex="0" role="region" aria-label="Arrastra para girar 360 grados. En 3D usa las flechas para girar y Escape para volver.">
  <small id="counter"></small><a class="zoom" href="#detail">Ver corona ↘</a>
  <div id="track"></div><canvas id="model" aria-hidden="true"></canvas>
  <div id="hint" role="status"><button id="explore">↻　Girar 360°</button></div>
  <div id="orbit" hidden><button id="side">Corona</button><button id="rear">Dorso</button><button id="farther" aria-label="Alejar">−</button><button id="closer" aria-label="Acercar">+</button><button id="reset">Frente</button></div>
  <button aria-label="Caja anterior" id="back">${arrow}</button><button aria-label="Caja siguiente" id="forward">${arrow}</button>
  <div id="caption" aria-live="polite"></div><button id="play" aria-pressed="false">▶ Galería</button>
 </div>
 <article>
 <small>Donostia　/　Cuarzo</small><h2 class="studioTitle">Serie 01<span>.</span></h2>
 ${option('Caja','shape','Circular|Cuadrada|Alargada')}
 ${option('Color de la caja','caseFinish',finishes)}
 ${option('Corona','knob','Circular|Cuadrada|Alargada')}
 ${option('Color de la corona','crownFinish',finishes)}
 ${option('Serigrafía','print','Números|Romanos|Soles')}
 ${option('Esfera','face','Nieve|Grafito|Acero')}
 ${swatches('Color de la serigrafía','printColor')}
 ${swatches('Agujas de hora y minuto','handColor')}
 ${swatches('Segundero','secondColor')}
 ${option('Material de la correa','material','Cuero|Metal|Silicona')}
 ${option('Color de la correa','band','Coñac|Negro|Bosque|Plata')}
 <div class="between"><strong id="price"></strong>${action('Ver referencia ↗')}</div>
 </article>
</section>
<div class="cols pad" id="detail"><figure><img id="macro" src="../relojes/corona0.webp" alt="Detalle lateral de la corona"><img id="macroCap" alt=""></figure><div><small>Detalle de fabricación</small><h2 id="crown"></h2><p id="crownInfo"></p><dl id="spec"><dt>Movimiento</dt><dd>Cuarzo</dd><dt>Caja de acero</dt><dd id="size"></dd><dt>Corona</dt><dd id="crownSpec"></dd><dt>Cristal</dt><dd>Mineral</dd><dt>Correa</dt><dd id="bandInfo"></dd><dt>Muñeca</dt><dd>14 a 21 cm</dd></dl><a href="#studio">Volver a configurar ↑</a></div></div>`,
 css:`
body{--paper:#f9f8f5;--radius:3px;--red:#d84220}
nav{padding:18px 4%;border-bottom:1px solid #2222;gap:3vw}
.logo{margin-right:auto;letter-spacing:-.08em;font-size:36px}
.logo span,.studioTitle span{color:var(--red)}
#time,#caption,#counter,.zoom{font:13px monospace;letter-spacing:.03em}
#time:before{content:'';display:inline-block;width:7px;height:7px;background:var(--red);border-radius:50%;margin:0 10px 1px 0}
#studio{display:grid;grid-template-columns:55% 45%;border-bottom:1px solid #2222}
#clock{background:linear-gradient(125deg,#edeae4,#d8d5cf 70%,#e6e3de);position:relative;overflow:hidden;touch-action:pan-y pinch-zoom;user-select:none;min-height:min(100vw,clamp(630px,81svh,940px))}
#clock{cursor:grab}#clock:active{cursor:grabbing}
#model{display:none;position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(7px 12px 10px #241e1636);pointer-events:none}
#clock.orbiting #model{display:block}
.orbiting :is(#track,#caption,#play){display:none}
#clock.orbiting{touch-action:none}
#hint,#orbit{position:absolute;bottom:15px;left:50%;transform:translateX(-50%);z-index:2;white-space:nowrap;font-size:13px;font-weight:600}
#explore,#orbit{background:#171716;color:white;box-shadow:0 4px 16px #0002;border-radius:26px}
#explore{padding:11px 18px}
#orbit{padding:3px}
#orbit button{padding:0 12px;height:40px;border-radius:22px;vertical-align:middle}
#orbit :is(#closer,#farther){font-size:20px;min-width:40px}
#clock #orbit button:hover,#clock #explore:hover{background:#444}
@media(max-width:500px){#orbit button{padding:0 8px}#hint,#orbit{bottom:6px;font-size:12px}#explore{padding:9px 13px}}
#track{position:absolute;inset:0;display:grid;place-items:center}
.piece{position:absolute;width:min(101%,max(700px,94vh));aspect-ratio:1;pointer-events:none;filter:drop-shadow(6px 12px 7px #30201347) drop-shadow(18px 26px 19px #30201322)}
.piece img,.piece svg{position:absolute;inset:0;width:100%;height:100%}
#clock :is(#back,#forward){position:absolute;top:50%;transform:translateY(-50%);border-radius:50%;background:#fffc;width:48px;height:48px;display:grid;place-items:center}
.piece img{top:-50%;height:200%}
#play{position:absolute;bottom:26px;right:4%;font:13px monospace}
#clock button:hover{opacity:1;background:#171717;color:white}
#clock button svg{width:24px}
#back{left:4%}#back svg{transform:rotate(180deg)}#forward{right:4%}
#counter,.zoom,#caption{position:absolute;top:26px;left:4%;z-index:1}
.zoom{left:auto;right:4%;text-decoration:none}
#caption{top:auto;bottom:26px;text-transform:uppercase}
#studio article{padding:44px 10%;align-self:center;max-width:740px;width:100%;justify-self:center}
.studioTitle{font-size:clamp(54px,6.6vw,112px);margin:7px 0 30px;letter-spacing:-.08em}
fieldset{padding:0;margin:0 0 23px;min-width:0;border:0}
legend{font-weight:700;font-size:15px;margin-bottom:9px;padding:0}
.choices{display:grid;grid-template-columns:repeat(3,1fr)}
.choices button{padding:12px 2px;border:1px solid #201f1d33;gap:8px;font-size:14px;font-weight:500;min-height:48px}
.choices [aria-pressed=true]{border-color:#141414;background:#fff;color:#131313;box-shadow:inset 0 0 0 .6px #141414}
.choices button:before{content:'';width:18px;height:18px;border-radius:50%;box-sizing:border-box}
#shape button:before{border:2px solid}
#shape button:nth-child(2):before{border-radius:5px}
#shape button:last-child:before{width:14px;height:21px;border-radius:3px}
#knob button:before{border:1.5px solid;background:repeating-linear-gradient(90deg,transparent 0 2px,currentColor 2px 3px);width:15px;height:17px}
#knob button:nth-child(2):before{border-radius:3px}
#knob button:last-child:before{width:21px;height:14px;border-radius:4px}
#print button:before{content:'12';font-weight:800;width:auto;line-height:18px}
#print button:nth-child(2):before{content:'XII';font:16px Georgia}
#print button:last-child:before{content:'☀';font-size:21px}
#face button:before{background:#fcfbf6;border:1px solid #0002}
#face button:nth-child(2):before{background:#292927}
#face button:last-child:before{background:linear-gradient(130deg,#838b91,#e5eaed,#848989)}
#material button:before{border-radius:3px;background:#986449;border-inline:3px double #f5d6ac}
#material button:nth-child(2):before{border:none;background:repeating-linear-gradient(#0000 0 5px,#555 5px 6px),linear-gradient(90deg,#aaa,#eee 30%,#787878 32%,#ddd 67%,#888 69%,#ccc)}
#material button:last-child:before{border:none;background:repeating-linear-gradient(#333 0 3px,#666 3px 4px)}
#band,#caseFinish,#crownFinish{grid-template-columns:repeat(4,1fr)}
:is(#caseFinish,#crownFinish) button{font-size:13px;gap:5px}
:is(#caseFinish,#crownFinish) button:before{background:linear-gradient(130deg,var(--tone),var(--glint) 42%,var(--tone) 75%);box-shadow:inset 0 0 0 1px #0002;--tone:#91979e;--glint:#fff}
:is(#caseFinish,#crownFinish) button:nth-child(2):before{--tone:#bd8329;--glint:#ffeb9e}
:is(#caseFinish,#crownFinish) button:nth-child(3):before{--tone:#b9745b;--glint:#ffdbc8}
:is(#caseFinish,#crownFinish) button:last-child:before{--tone:#131417;--glint:#67686d}
#detail figure{position:relative}
#detail figure img{width:100%;height:auto;aspect-ratio:1}
#macroCap{position:absolute;inset:0;mask-size:100% 100%;-webkit-mask-size:100% 100%}

#band button:last-child:before{background:#c0c4ca}
#bandInfo{overflow-wrap:anywhere}
#band button:before{background:#985431;border-radius:3px}
#band button:nth-child(2):before{background:#242324}
#band button:nth-child(3):before{background:#244537}
.inks legend{width:100%;margin-bottom:5px}
.inks output{float:right;font-weight:500;font-size:13px;color:#565552}
.inks .choices{display:flex;justify-content:space-between;gap:0}
.inks button{position:relative;min-height:36px;width:min(11%,38px);padding:0;border:0;border-radius:50%;background:none}
.inks button:before{width:min(80%,26px);height:auto;aspect-ratio:1;background:var(--ink);box-shadow:inset 0 0 0 1px #0002}
.inks button[aria-pressed=true]{box-shadow:none;background:none}
.inks button[aria-pressed=true]:before{outline:2px solid #191919;outline-offset:2px}
.inks button:hover:before{transform:scale(1.09)}
.inks button span{position:absolute;clip-path:inset(50%);white-space:nowrap}
#studio .between{flex-wrap:wrap;gap:10px}
#save{max-width:100%;overflow-wrap:anywhere}
#studio .between{border-top:1px solid #0002;padding-top:21px;margin-top:30px}
#price{font:30px 'Space Grotesk';letter-spacing:-.06em}
#save{padding:16px 21px}
#detail figure{background:#c9c7c2;overflow:hidden}
#detail h2{margin-top:16px}
#spec{display:grid;grid-template-columns:auto 1fr;font:14px monospace}
#spec>*{margin:0;padding:16px 0;border-bottom:1px dotted}#spec dd{text-align:right}
@media(max-width:1100px){#studio article{padding:36px 6%}.choices button{font-size:13px;gap:5px}#studio{grid-template-columns:52% 48%}}
@media(min-width:801px){
#studio article{padding:26px 6%}
.studioTitle{font-size:clamp(48px,5vw,84px);margin-bottom:20px}
fieldset{margin-bottom:15px}
#studio .between{margin-top:16px;padding-top:16px}
#clock{min-height:0;position:sticky;top:0;align-self:start;height:min(100svh,940px);max-height:100%}
}
@media(min-width:801px) and (max-width:1000px){:is(#band,#caseFinish,#crownFinish) button{flex-direction:column;padding:5px 0}}
@media(max-width:800px){
nav{font-size:13px}.logo{font-size:27px}
#studio{display:block}#clock{position:sticky;z-index:2;top:0;min-height:0;height:min(97vw,45svh)}.piece{width:min(102%,60svh)}#play{bottom:15px;font-size:11px}#studio article{scroll-margin-top:45svh}#studio button{scroll-margin-top:min(97vw,45svh)}
#clock :is(#back,#forward){width:37px;height:37px}#back{left:2%}#forward{right:2%}
#counter,.zoom,#caption{font-size:11px}#caption{bottom:15px}#counter,.zoom{top:15px}
#studio article{padding:25px 5%}.studioTitle{margin-bottom:20px}fieldset{margin-bottom:17px}
}
@media(max-width:440px){nav a[href="#detail"]{display:none}.choices button{flex-direction:column;padding:8px 0}#save{padding:14px;font-size:13px}}
`,
 init(){
const models=[
 {w:169,h:169,r:169,size:'Ø 38 mm',crown:'Corona circular',note:'El estriado recorre todo el cilindro. Dos aros pulidos enmarcan el botón central satinado.'},
 {w:151,h:151,r:28,size:'34,4 × 34,4 mm',crown:'Corona cuadrada',note:'Cuatro caras planas y cantos redondeados facilitan el agarre. El centro circular contrasta con el contorno.'},
 {w:126,h:180,r:15,size:'29,4 × 40,2 mm',crown:'Corona alargada',note:'Una corona más larga deja espacio para apoyar los dedos. Las estrías longitudinales terminan en un borde pulido.'}
]
function inkFor(id,fallback){
 return $('#'+id+' [aria-pressed=true]').dataset.ink||fallback
}
function dial(model,style,color){
 const {w,h,r}=models[model]
 const ink=color===1?'#faf4e5':'#161716'
 const hands=inkFor('handColor',ink),seconds=inkFor('secondColor'),printing=inkFor('printColor',ink)
 const paint=['#fbf8ed','#262628','#abb4b9'][color]
 const romans='XII I II III IV V VI VII VIII IX X XI'.split(' ')
 let marks=''
 // Map each angle onto a circle or a rounded rectangle, including the corners.
 function position(a,inset){
  const x=Math.sin(a),y=-Math.cos(a),u=w-inset,v=h-inset
  let d=Math.min(u/Math.abs(x),v/Math.abs(y))
  if(model===0)d=u
  else{
   const q=Math.max(2,r-inset),cx=u-q,cy=v-q
   if(Math.abs(x*d)>cx&&Math.abs(y*d)>cy){
    const dot=Math.abs(x)*cx+Math.abs(y)*cy
    d=dot+Math.sqrt(Math.max(0,dot*dot-cx*cx-cy*cy+q*q))
   }
  }
  return [x*d,y*d]
 }
 for(let i=0;i<60;i++){
  const a=i*Math.PI/30,big=i%5===0
  const [x,y]=position(a,8),[tx,ty]=position(a,big?19:13)
  marks+='<path d="M'+x+' '+y+'L'+tx+' '+ty+'" stroke-width="'+(big?3:1.1)+'" stroke="currentColor"/>'
  if(!big)continue
  const [px,py]=position(a,style===1?42:36)
  const n=i/5
  marks+='<g transform="translate('+px+' '+py+')">'
  if(style===2){
   const radius=n%3?5:7
   marks+='<circle r="'+radius+'"/>'
   for(let j=0;j<12;j++)marks+='<path stroke="currentColor" stroke-width="1.6" d="M0 -'+(radius+2)+'v-3.5" transform="rotate('+j*30+')"/>'
  }else{
   marks+='<text y="7" font-family="'+(style?'Georgia,serif':'DM Sans')+'" font-size="'+(style?20:22)+'" font-weight="'+(style?500:700)+'">'+(style?romans[n]:n||12)+'</text>'
  }
  marks+='</g>'
 }
 const hand=(length,width)=>'<g class="hand" fill="'+hands+'"><path d="M0 -'+length+' l'+width+' 16 V12 H-'+width+' V'+(16-length)+'Z" stroke="'+(color===1?'#444':'#999')+'" stroke-width=".8"/><path d="M0 -'+(length-18)+'V-14" stroke="'+paint+'" stroke-width="2"/></g>'
 return '<svg viewBox="-320 -320 640 640" text-anchor="middle" fill="currentColor" style="color:'+ink+'"><defs><linearGradient id="glass'+model+'" x2="95%" y2="65%"><stop stop-color="#fff" stop-opacity=".38"/><stop offset=".48" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-opacity=".14"/></linearGradient></defs>'+
 '<rect x="-'+w+'" y="-'+h+'" width="'+2*w+'" height="'+2*h+'" rx="'+r+'" fill="'+paint+'" stroke="#0004" stroke-width="4"/><rect x="-'+w+'" y="-'+h+'" width="'+2*w+'" height="'+2*h+'" rx="'+r+'" fill="url(#glass'+model+')"/><g class="printing" color="'+printing+'" fill="'+printing+'">'+marks+'</g>'+
 '<text y="-55" font-family="Space Grotesk" font-size="21" letter-spacing="-1">minuto.</text><text y="66" font-size="8" letter-spacing="3">SERIE 01</text>'+
 hand(w*.54,6)+hand(w*.82,4)+'<g class="hand" fill="'+seconds+'" ><rect x="-1.2" y="'+(22-w)+'" width="2.4" height="'+(w+12)+'"/><circle cy="28" r="4"/></g><g class="pivot"><circle fill="'+hands+'" r="8"/><circle fill="'+seconds+'"  r="4"/></g></svg>'
}
const track=$('#track'),clock=$('#clock')
const pieces=models.map(()=>{
 const node=document.createElement('div')
 node.className='piece'
 track.append(node)
 return node
})
let active=0,dir=0,timer,lastBand=0,lastKnob=0
const viewer=createWatchViewer(clock,models,pieces,stop)
const play=$('#play')
function stop(){
 clearInterval(timer)
 timer=null
 play.textContent='▶ Galería'
 play.ariaPressed='false'
}
play.onclick=()=>{
 if(timer)return stop()
 viewer.front()
 play.textContent='Ⅱ Pausar'
 play.ariaPressed='true'
 timer=setInterval(()=>move(-1),3500)
 move(-1)
}
document.addEventListener('click',e=>{
 if(e.isTrusted&&e.target!==play)stop()
},true)
function tick(){
 const stamp=new Date().toLocaleTimeString('es',{timeZone:clock.dataset.zone,hourCycle:'h23'})
 const [h,m,s]=stamp.split(':').map(Number)
 el('#time').textContent=stamp
 all('.hand').forEach((el,i)=>el.setAttribute('transform','rotate('+[h*30+m/2,m*6+s/10,s*6][i%3]+')'))
 viewer.tick()
}
function move(step){
 dir=step
 all('#shape button')[(active+step+3)%3].click()
}
$('#back').onclick=()=>move(-1)
$('#forward').onclick=()=>move(1)
clock.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){stop();e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
}
watch(()=>{
 const k=index('shape'),knob=index('knob'),face=index('face'),band=index('band'),print=index('print')
 const material=index('material'),strap=material*4+band
 const renderPath=n=>'../relojes/'+(material?material+'-':'')+n+band+'.webp'
 const housing=index('caseFinish'),capColor=index('crownFinish')
 const inks=['printColor','handColor','secondColor']
 for(const id of inks)$('#'+id+'Name').textContent=selected(id)
 const step=dir||Math.sign(k-active)
 dir=0
 pieces.forEach((p,i)=>{
  const key=[face,print,strap,knob,housing,capColor,...inks.map(index)].join('-')
  if(p.dataset.key!==key){
   p.innerHTML=dial(i,print,face)
   // Separate the cap at the stem in the 640-unit orthographic projection.
   const cut=n=>50+(models[n].w+31)/6.4
   function layer(src,cap){
    const img=new Image()
    img.alt=''
    img.src=src
    if(cap){
     img.style.clipPath='inset(47% 0 47% '+cut(knob)+'%)'
     img.style.left=(cut(i)-cut(knob))+'%'
    }else{
     img.style.clipPath='inset(0 '+(100-cut(i)-.12)+'% 0 0)'
    }
    p.insertBefore(img,p.lastElementChild)
   }
   layer(renderPath(i),false)
   if(housing)layer('../relojes/metal'+i+housing+'.webp',false)
   layer(capColor?'../relojes/metal'+knob+capColor+'.webp':renderPath(knob),true)
   p.dataset.key=key
  }
  p.getAnimations().forEach(a=>a.cancel())
  const pos=i===k?0:(i===active?-step:1)
  p.style.transform='translateX('+pos*120+'%)'
  p.style.visibility=i===k?'visible':'hidden'
  if(k!==active&&(i===active||i===k)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   p.animate([{transform:'translateX('+(i===k?step*120:0)+'%)',visibility:'visible'},{transform:p.style.transform,visibility:'visible'}],{duration:540,easing:'cubic-bezier(.22,.7,.25,1)'})
  }
 })
 // A pending exchange can sync the new SVG hands immediately.
 tick()
 viewer.select(k,!timer&&(k!==active||strap!==lastBand||knob!==lastKnob),lastBand,lastKnob)
 lastKnob=knob
 active=k
 lastBand=strap
 $('#counter').textContent='0'+(k+1)+' / 03'
 $('#caption').textContent=selected('shape')
 const detail=color=>'../relojes/'+(color?'detalle'+knob+color:'corona'+knob)+'.webp'
 $('#macro').src=detail(housing)
 $('#macroCap').src=detail(capColor)
 $('#macroCap').style.maskImage='url(../relojes/cap'+knob+'.webp)'
 $('#macro').alt=models[knob].crown+' en '+selected('crownFinish')+' sobre caja en '+selected('caseFinish')
 $('#crownSpec').textContent=selected('knob')+' · '+selected('crownFinish')
 $('#crown').textContent=models[knob].crown
 $('#crownInfo').textContent=models[knob].note
 $('#bandInfo').textContent=selected('material')+' · '+selected('band')+' · 18 mm'
 $('#size').textContent=models[k].size+' · '+selected('caseFinish')
 $('#price').textContent=eur([98,115,130][face])
 $('#save').textContent='Ver referencia ↗'
})
setInterval(tick,1000)
if(location.hash==='#360')$('#explore').click()
save('Serie 01',()=>['Caja '+selected('shape')+' '+selected('caseFinish'),'Corona '+selected('knob')+' '+selected('crownFinish'),selected('print')+' · '+selected('printColor'),'Agujas '+selected('handColor'),'Segundero '+selected('secondColor'),selected('face'),selected('material'),selected('band')].join(' / '))
 }
}
