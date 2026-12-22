const allFinds=collection.concat(secrets)
const totalFound=()=>allFinds.filter(([id])=>foundIds.has(id)).length
const touchScreen=matchMedia('(pointer:coarse)')
let messageTimer,celebrationTimer,celebrationDue=false
function message(text){
  const el=$('#message')
  el.textContent=text;el.hidden=false
  clearTimeout(messageTimer);messageTimer=setTimeout(()=>el.hidden=true,3500)
}
function vibrateOnce(ms=12){
  if(touchScreen.matches&&!reduced.matches&&navigator.vibrate)navigator.vibrate(ms)
}
function celebrate(){
  if(album.open||!$('#photo').hidden||document.body.classList.contains('clean')){
    celebrationDue=true;return
  }
  celebrationDue=false
  const banner=$('#victory')
  banner.hidden=false;$('#found').hidden=true
  vibrateOnce([18,60,26])
  if(!reduced.matches){
    banner.querySelector('.coin').animate([{transform:'scale(.25) rotate(-150deg)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:900})
    for(let i=0;i<48;i++){
      const dot=document.createElement('i'),a=i*2.4,r=80+Math.random()*245
      dot.style.background=i%3?'#ffda76':'#fff4d9'
      banner.append(dot)
      const dx=Math.cos(a)*r,dy=Math.sin(a)*r-145
      dot.animate([{transform:'scale(.1)'},{transform:'translate('+dx+'px,'+dy+'px) rotate(220deg)',offset:.42,opacity:1},{transform:'translate('+dx*1.25+'px,'+(dy+215)+'px) rotate(510deg)',opacity:0}],{duration:1500+Math.random()*800,easing:'ease-out'}).onfinish=()=>dot.remove()
    }
  }
  clearTimeout(celebrationTimer);celebrationTimer=setTimeout(()=>banner.hidden=true,4600)
}
function openPanel(story){
  openTray(false)
  for(const id of ['found','thought','message','victory','shareText'])$('#'+id).hidden=true
  $('#story').hidden=!story
  album.classList.toggle('story',story)
  album.setAttribute('aria-labelledby',story?'storyTitle':'bookTitle')
  resetPrompt(false);$('#shareNotice').textContent=''
  album.showModal()
  $(story?'#story':'.pages').scrollTop=0
}
function resetPrompt(show){
  $('#confirmReset').hidden=!show
  $('#share').hidden=$('#restart').hidden=show
  $('#shareText').hidden=true;$('#shareNotice').textContent=''
  if(show)$('#cancelReset').focus()
}
function clearBook(){
  foundIds.clear()
  if(canSave)try{localStorage.removeItem(storageKey)}catch{canSave=false}
  celebrationDue=false;dozing=false;affection=stress=0;lastPet=-Infinity
  chooseToy(-1);state='Atenta';lastInput=nowMs()
  resetPrompt(false);paintBook();$('.pages').scrollTop=0
  $('#shareNotice').textContent='Progreso reiniciado.'
  $('#restart').focus()
}
async function shareBook(){
  const url='https://suliaragon.github.io/PortFolioWebProyect/tayra/'
  const text='He conseguido '+totalFound()+' de '+allFinds.length+' descubrimientos con Tayra. ¿Cuántos consigues tú?'
  if(navigator.share){
    try{await navigator.share({title:'Tayra',text,url});return}
    catch(e){if(e.name==='AbortError')return}
  }
  try{
    await navigator.clipboard.writeText(text+' '+url)
    $('#shareNotice').textContent='Resultado y enlace copiados.'
  }catch{
    const el=$('#shareText')
    el.hidden=false;el.value=text+' '+url;el.select()
    $('#shareNotice').textContent='Copia el resultado y el enlace.'
  }
}

let earPoint=null
let typing='',typedAt=0,lastTouch=-Infinity,earSide=0,earUntil=0,touchAt=0
let baseline=null,orientationTimer,orientationActive=false
function callTayra(){
  if(toy>=0)chooseToy(-1)
  lastInput=nowMs();dozing=false;irritatedUntil=0
  effect('¿Me llamas?',1950)
  vibrateOnce()
}
function earGesture(e,dx,dy){
  const t=nowMs()
  if(e.target!==renderer.domElement){earPoint=null;return}
  if(e.pointerType==='touch'){
    touchAt=t
    if(e.type==='pointerdown'&&Math.abs(dx)<1.17&&dy>.55&&dy<1.8){
      if(t-lastTouch<420){lastTouch=-Infinity;callTayra();return}
      lastTouch=t
    }
  }
  if(toy>=0||dozing||state==='Dormida')return
  if(Math.abs(Math.abs(dx)-1.68)<.57&&dy<.95&&dy>-1.36){
    const side=Math.sign(dx)
    if(earPoint&&side===earPoint.side&&t-earPoint.time<260){
      earPoint.travel+=Math.hypot(dx-earPoint.x,dy-earPoint.y)
      if(earPoint.travel>.17){
        if(t>earUntil)vibrateOnce()
        earUntil=t+490;earSide=side
      }
    }else earPoint={side,travel:0}
    Object.assign(earPoint,{x:dx,y:dy,time:t})
  }else earPoint=null
}
function orient(e){
  if(e.gamma==null||e.beta==null||!orientationActive)return
  clearTimeout(orientationTimer)
  if(!baseline){baseline={x:e.gamma,y:e.beta};message('Inclina el móvil para guiar su mirada.')}
  if(album.open||!$('#photo').hidden||nowMs()-touchAt<1000||toy>=0)return
  const a=(screen.orientation?.angle||window.orientation||0)*Math.PI/180
  const horizontal=(e.gamma-baseline.x)/21,vertical=(e.beta-baseline.y)/21
  const nx=Math.tanh(horizontal*Math.cos(a)+vertical*Math.sin(a))
  const ny=Math.tanh(horizontal*Math.sin(a)-vertical*Math.cos(a))
  if(Math.abs(tx-nx)+Math.abs(ty-ny)<.04)return
  tx=nx;ty=ny;lastInput=nowMs()
  if(state==='Dormida'&&action!=='Despierta'){dozing=false;effect('Despierta',920)}
}
function stopMotion(){
  clearTimeout(orientationTimer)
  window.removeEventListener('deviceorientation',orient)
  orientationActive=false;baseline=null;tx=ty=0;$('#motion').setAttribute('aria-pressed','false')
}
async function toggleMotion(){
  if(orientationActive){stopMotion();message('Inclinación desactivada.');return}
  try{
    if(typeof DeviceOrientationEvent.requestPermission==='function'&&await DeviceOrientationEvent.requestPermission()!=='granted')throw Error()
    orientationActive=true;$('#motion').setAttribute('aria-pressed','true')
    window.addEventListener('deviceorientation',orient)
    orientationTimer=setTimeout(()=>{if(!baseline){stopMotion();message('Sin datos del sensor. Puedes usar el dedo.')}},3500)
  }catch{stopMotion();message('No se pudo activar la inclinación. Puedes usar el dedo.')}
}
function setupExtras(){
  $('#storyButton').onclick=()=>openPanel(true)
  $('#book').onclick=()=>openPanel(false)
  $('#share').onclick=shareBook
  $('#restart').onclick=()=>resetPrompt(true)
  $('#cancelReset').onclick=()=>{resetPrompt(false);$('#restart').focus()}
  $('#clearScore').onclick=clearBook
  const motion=$('#motion')
  motion.hidden=!((touchScreen.matches||navigator.maxTouchPoints)&&window.DeviceOrientationEvent&&window.isSecureContext)
  motion.onclick=toggleMotion
  window.addEventListener('orientationchange',()=>baseline=null)
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||album.open||!$('#photo').hidden)return
    const t=nowMs()
    typing=((t-typedAt<1600?typing:'')+e.key.toLowerCase()).slice(-5);typedAt=t
    if(typing==='tayra'){typing='';callTayra()}
  })
}
