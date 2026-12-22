const playButton=document.querySelector('#playButton'),tray=document.querySelector('#tray')
const playText=playButton.querySelector('span')
let toy=-1,activeSince=0,lastInput=0,lastPet=-Infinity,irritatedUntil=0,ignoreDirection=1
let state='Atenta',since=0,action='',actionStart=0,actionEnd=0
let oldPoint,rotationSum=0,frantic=0,reversals=0,previousRun=0
let affection=0,stress=0,tiltSide=1
let photoDue=0,propX=0,propY=0,lastTarget=0,atRest=false
const tips=['Mueve la pelota','Acerca el premio','¡De paseo!','¡Baño no!','Acércame el peluche','Pulsa para hacer la foto']
const nowMs=()=>performance.now()
function openTray(show){
  document.body.classList.toggle('tray-open',show)
  tray.hidden=!show;playButton.setAttribute('aria-expanded',show)
}
let tapX=0,tapY=0,taps=0,lastTap=-Infinity,petStart=0,dozing=false,hoverSince=0,away=0,ballRun=0,ballTurns=0,ballTime=0
function chooseToy(i){
  hoverSince=ballRun=ballTurns=taps=0;dozing=false
  $('#thought').hidden=true
  openTray(false)
  const t=nowMs()
  toy=i;activeSince=lastInput=t;photoDue=0;action='';irritatedUntil=0
  strokeTime=-Infinity;stroke=0;oldPoint=null;frantic=rotationSum=reversals=0
  $('#photo').hidden=true
  document.body.classList.toggle('playing',i>=0)
  $('#putAway').hidden=i<0
  playText.textContent=i<0?'Jugar':toys[i].name
  for(const [j,obj] of toys.entries()){
    obj.visible=i===j
    $('#toys').children[j].setAttribute('aria-pressed',j===i)
  }
  propX=Math.min(2.5,innerWidth/unit*.34);propY=-.84
  tx=i<0||i===5?0:Math.tanh(propX*.54);ty=i<0||i===5?0:-.34
  updateHint()
}
function updateHint(){
  const hint=$('footer span')
  hint.textContent=toy>=0?tips[toy]:matchMedia('(pointer:coarse)').matches?'Desliza el dedo':'Mueve el cursor'
  if(state!=='Atenta'&&toy<0)hint.textContent=state
}
function cleanView(clean){
  document.body.classList.toggle('clean',clean)
  const button=$('#clean')
  button.setAttribute('aria-pressed',clean)
  button.title=clean?'Mostrar controles (H)':'Vista limpia (H)'
  button.setAttribute('aria-label',button.title)
  if(clean)chooseToy(-1)
}
function effect(name,duration){
  action=name;actionStart=nowMs();actionEnd=actionStart+duration
}
function addPet(now){
  if(dozing)return
  if(now-lastPet>650)petStart=now
  if(now-petStart>3500){
    dozing=true;discover('nap');action='';irritatedUntil=0
    return
  }
  if(now-lastPet>950){
    affection=Math.min(8,affection+1);stress=Math.max(0,stress-1.6)
  }
  lastPet=now
}
function pointerBehavior(e,dx,dy){
  const t=nowMs()
  if(dozing&&previousPoint&&e.type==='pointermove'&&t-lastInput<600){lastInput=t;return}
  if((dozing||state==='Dormida')&&toy<0){
    dozing=false;effect('Despierta',920)
  }
  hoverSince=0
  lastInput=t
  if(e.target!==renderer.domElement){oldPoint=null;return}
  if(toy>=0){
    if(toy===0&&e.type==='pointermove'){
      discover('ball')
      const delta=Math.abs(dx-propX)>Math.abs(dy-propY)?dx-propX:dy-propY
      if(t-ballTime>350)ballTurns=ballRun=0
      if(delta*ballRun<0&&Math.abs(ballRun)>.85){ballTurns++;ballRun=0}
      ballTime=t;ballRun+=delta
      if(ballTurns>=3&&t>actionEnd){effect('¡Salto!',820);ballTurns=0}
    }
    propX=dx;propY=dy
    if(toy===5){tx=ty=0;return}
    if(toy===1&&Math.hypot(dx,dy+1.24)<.86&&action!=='¡Ñam!')effect('¡Ñam!',1100)
    if(toy===4&&Math.hypot(dx,dy+1.29)<1&&action!=='¡Lo tengo!')effect('¡Lo tengo!',1800)
    return
  }
  const center=current.nose.getWorldPosition(noseCenter)
  const nearNose=Math.hypot((dx-center.x)/.61,(dy-center.y)/.49)<1
  if(nearNose&&(e.type==='pointermove'||e.pointerType==='touch'))hoverSince=t
  if(e.type==='pointerdown'){
    openTray(false)
    const ray=new T.Raycaster()
    ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera)
    // During a sneeze the muzzle moves away from the original contact point.
    const repeatTap=taps>0&&t-lastTap<950&&Math.hypot(dx-tapX,dy-tapY)<.49
    if(nearNose||repeatTap||ray.intersectObject(current.nose,true).length){
      if(!repeatTap){tapX=dx;tapY=dy}
      taps=t-lastTap<950?taps+1:1;lastTap=t
      if(taps>=3){taps=0;effect('¡Guau!',740);return}
      if(action==='¡Achís!')return
      effect('¡Achís!',1080);stress=Math.min(6,stress+.5);return
    }
  }
  const r=Math.hypot(dx,dy),angle=Math.atan2(dy,dx)
  if(oldPoint&&t-oldPoint.time<245){
    const elapsed=t-oldPoint.time
    const stepX=dx-oldPoint.x,stepY=dy-oldPoint.y
    const dist=Math.hypot(stepX,stepY)
    let arc=angle-oldPoint.angle
    if(arc>Math.PI)arc-=2*Math.PI
    if(arc<-Math.PI)arc+=2*Math.PI
    if(r>.63&&oldPoint.r>.63&&Math.abs(arc)<1.17)rotationSum+=arc
    else rotationSum=0
    if(Math.abs(rotationSum)>5.32&&t>irritatedUntil){
      tiltSide=Math.sign(rotationSum);effect('Curiosa',2700);rotationSum=frantic=reversals=0
    }
    const signed=Math.abs(stepX)>Math.abs(stepY)?stepX:stepY
    if(Math.sign(signed)!==Math.sign(previousRun)&&Math.abs(previousRun)>1.65){
      reversals++;previousRun=0
    }
    previousRun+=signed
    frantic=Math.max(0,frantic-elapsed*.009)+dist
    if(frantic>12&&reversals>=3&&Math.abs(rotationSum)<2&&t>irritatedUntil+1300&&t>lastPet+1000&&t>actionEnd){
      stress=Math.min(6,stress+1.5)
      irritatedUntil=t+1900+stress*230;ignoreDirection=dx>0?-1:1
      effect('Indignada',irritatedUntil-t)
      frantic=reversals=0
    }
  }else rotationSum=frantic=reversals=previousRun=0
  oldPoint={x:dx,y:dy,r,angle,time:t}
}
const rewards={'Mimosa':'pet','¡Achís!':'nose',Curiosa:'circle',Indignada:'fast',Dormida:'sleep',Despierta:'wake','¡Ñam!':'treat','¡De paseo!':'walk',Escondida:'bath','¡Lo tengo!':'bear','¡Guau!':'bark','¡Salto!':'jump',Olfateando:'sniff','¡Has vuelto!':'hello'}
const noseCenter=new THREE.Vector3()
function leaveScene(){
  hoverSince=0
  if(!away&&toy<0&&!album.open)away=nowMs()
}
function returnToScene(){
  if(away&&nowMs()-away>650&&toy<0&&!album.open){
    lastInput=nowMs();dozing=false;irritatedUntil=0;effect('¡Has vuelto!',1750)
  }
  away=0
}
function advance(t,dt){
  if(hoverSince&&t-hoverSince>1250&&!action&&toy<0){
    hoverSince=0;effect('Olfateando',1700)
  }
  stress=Math.max(0,stress-dt*.032)
  if(action&&t>=actionEnd){
    const ended=action;action=''
    if(ended==='Despierta'&&toy<0)effect('Sacudida',840)
    if(ended==='¡Ñam!')chooseToy(-1)
    if(ended==='¡Achís!'&&stress>1)effect('Sacudida',990)
  }
  const idle=t-lastInput
  if(!action&&!dozing&&toy<0&&idle>11300&&idle<12500&&state!=='Sacudida'&&!atRest){
    effect('Sacudida',980);atRest=true
  }
  if(idle<1000)atRest=false
  const resting=dozing||idle>=29000?'Dormida':idle>=24200&&idle<26400?'Bostezo':idle>=15500?'Aburrida':''
  const next=action||(toy>=0?['Contenta','Relamiéndose','¡De paseo!','Escondida','Juguetona','Posando'][toy]:
    resting||(t-lastPet<2100+affection*300?'Mimosa':stress>2?'Recelosa':affection>=2?'Contenta':'Atenta'))
  if(next!==state){
    state=next;since=t
    if(rewards[state]&&!(dozing&&state==='Dormida'))discover(rewards[state])
    think(state)
    $('#sleep').hidden=state!=='Dormida';updateHint()
  }
  if(action==='¿Me llamas?')return [0,.16]
  if(t<irritatedUntil)return [ignoreDirection*.87,.24]
  if(state==='Dormida'||state==='Bostezo'||toy===5)return [0,0]
  if(state==='Aburrida')return [tx*.35,-.3]
  if(toy===3)return [-tx*.64,-.43]
  if(action==='¡Lo tengo!'||action==='¡Ñam!')return [0,-.04]
  return [tx,ty]
}
function poseModel(t,dt){
  const age=(t-since)/1000,phase=T.MathUtils.clamp((t-actionStart)/Math.max(1,actionEnd-actionStart),0,1)
  const pulse=Math.sin(Math.PI*phase)
  const moving=!reduced.matches
  const excited=state==='Contenta'||state==='¡De paseo!'||state==='¡Has vuelto!'||state==='¡Salto!'
  const nap=state==='Dormida',bored=state==='Aburrida',yawning=state==='Bostezo'
  const yawn=yawning?T.MathUtils.smoothstep(age,0,.92)*(1-T.MathUtils.smoothstep(age,1.18,2.2))*(.96+.04*Math.sin(age*12)):0
  const listen=action==='¿Me llamas?'?pulse:0
  const alert=liftEars(toy===0?1:listen,dt,10,.72)
  const wake=action==='Despierta'?pulse:0
  const sneeze=action==='¡Achís!'?Math.sin(phase*Math.PI)*Math.exp(-((phase-.44)**2)/.013):0
  const shake=action==='Sacudida'&&moving?pulse*Math.sin(phase*10*Math.PI):0
  const cuddle=state==='Mimosa'
  const curious=action==='Curiosa'?tiltSide*Math.sin(phase*3*Math.PI)*pulse:0
  const pant=excited?.5+.5*Math.sin(t*.012):0
  const {head,ears,tag,nose}=current
  const sleep=settleNap(nap?1:0,dt,7,.93)
  const hide=settleHide(toy===3?1:0,dt,7,.85)
  const joy=settleJoy(excited?1:0,dt,9,.8)
  const jump=action==='¡Salto!'?pulse*pulse:0
  const bark=action==='¡Guau!'?Math.abs(Math.sin(phase*Math.PI*2))*pulse:0
  const bounce=moving?(toy===2?.21*Math.abs(Math.sin(age*7)):jump*.32):0
  current.chest.position.y=moving?jump*.32:0
  head.rotation.x-=.12*jump+.1*bark
  head.rotation.z+=action==='¡Has vuelto!'&&moving?.11*Math.sin(phase*13)*pulse:0
  const grab=action==='¡Lo tengo!'?pulse:0
  const lickAngle=action==='¡Ñam!'?phase*Math.PI:age*4.4
  const lick=toy===1?Math.max(0,Math.sin(lickAngle))**2:0
  const sweep=lick*Math.cos(lickAngle)*2
  const smile=softSmile(Math.max(bark,yawn,joy*(.62+pant*.28),grab*.83,cuddle?.21:0,toy===5?.42:0),dt,23,1)
  const wrinkle=Math.max(Math.abs(head.rotation.y)*1.95,sneeze)
  head.rotation.x+=.22*sleep+.091*(bored?1:0)-.26*yawn+.39*sneeze-.093*wake+.12*hide-.125*grab
  head.rotation.z+=.33*listen+.286*curious+.23*sleep+.14*hide+.19*shake+(toy===5?.138:0)
  head.rotation.y+=.36*shake
  head.position.y+=-.48*sleep-.65*hide-.19*sneeze+.21*wake+bounce+.16*grab
  head.position.x+=hide*.47*Math.tanh(-propX*2)
  if(moving)head.position.y+=joy*.053*Math.sin(t*.012)+.047*sleep*Math.sin(t*.002)
  ears.forEach(p=>{
    const side=Math.sign(p.position.x)
    p.position.y=.89+.16*alert
    p.rotation.z+=side*.22*alert
    p.rotation.z+=side*(joy*.112-hide*.092+wake*.15+bounce*.6)+shake*.36
    p.rotation.x+=sneeze*.3
  })
  tag.rotation.z+=shake*.21+curious*.093
  nose.scale.x+=.112*sneeze
  const follow=toy>=0&&toy<5?1:0
  nose.position.x=.055*follow*gx
  nose.position.y+=.038*follow*gy
  nose.rotation.y=.072*gx*follow
  head.rotation.x+=.039*yawn*Math.sin(age*4)
  head.rotation.y+=.028*gx*follow
  const gape=.28*bark+.53*yawn+.18*smile+.091*lick
  current.jaw.rotation.x=gape
  current.mouth.scale.y=1+3.1*gape
  current.mouth.position.y=-1.24-.41*gape
  current.expression.set(wrinkle,smile,lick,gape)
  return {sweep,sleep,hide,wake,smile,yawn,lick,joy,grab,sneeze,closed:Math.max(sleep,yawn*.95,sneeze,bored?.34:0,hide*.39)}
}
const liftEars=makeSpring(),softSmile=makeSpring(),settleNap=makeSpring(),settleHide=makeSpring(),settleJoy=makeSpring()
function makeSpring(){let f;return (...args)=>(f??=spring())(...args)}
function moveToy(t,dt,pose){
  if(toy<0)return
  const obj=toys[toy],age=(t-activeSince)/1000
  const margin=.49
  const px=T.MathUtils.clamp(propX,camera.left+camera.position.x+margin,camera.right+camera.position.x-margin)
  const py=T.MathUtils.clamp(propY,camera.bottom+camera.position.y+margin,camera.top+camera.position.y-margin)
  const hold=action==='¡Lo tengo!'||action==='¡Ñam!'
  const target=hold?new T.Vector3(0,-1.62,3.54).applyQuaternion(current.head.quaternion).add(current.head.position):new T.Vector3(px,py,4.7)
  if(toy===5){target.x=1.98;target.y=-1.52}
  if(age<.095)obj.position.copy(target)
  obj.position.lerp(target,1-Math.exp(-dt*17))
  obj.rotation.z=obj.userData.angle+(reduced.matches?0:toy===0?px*-.66:Math.sin(age*3)*.1)
  obj.rotation.y=hold?current.head.rotation.y:0
  const eaten=action==='¡Ñam!'?1-T.MathUtils.smoothstep(t-actionStart,180,725):1
  obj.scale.setScalar((toy===4?.86:.644)*eaten)
  obj.visible=eaten>0&&!photoDue&&$('#photo').hidden
}
function takePhoto(){
  if(photoDue||!$('#photo').hidden)return
  photoDue=nowMs()+490;effect('Posando',1450)
}
function capture(t){
  if(!photoDue||t<photoDue)return
  photoDue=0
  const src=renderer.domElement,out=document.createElement('canvas')
  out.width=out.height=Math.min(src.width,src.height)
  const ctx=out.getContext('2d'),n=out.width
  const bg=ctx.createRadialGradient(n*.56,n*.39,0,n*.5,n*.5,n*.76)
  bg.addColorStop(0,current.light);bg.addColorStop(1,current.bg)
  ctx.fillStyle=bg;ctx.fillRect(0,0,n,n)
  const left=T.MathUtils.clamp(src.width*originX/innerWidth-n/2,0,src.width-n)
  const top=T.MathUtils.clamp(src.height*originY/innerHeight-n*.39,0,src.height-n)
  ctx.drawImage(src,left,top,n,n,0,0,n,n)
  $('#photo img').src=$('#photo a').href=out.toDataURL()
  $('#photo').hidden=false;discover('photo')
  if(!reduced.matches)$('#flash').animate([{opacity:.64},{opacity:0}],{duration:280})
}
function shortcuts(e){
  if(e.repeat||album.open)return
  if(e.key==='Escape'){
    if(!$('#photo').hidden)$('#photo').hidden=true
    else if(!tray.hidden)openTray(false)
    else if(toy>=0)chooseToy(-1)
    else cleanView(false)
  }
  if(e.key.toLowerCase()==='h')cleanView(!document.body.classList.contains('clean'))
  if(document.body.classList.contains('clean'))return
  if(e.key.toLowerCase()==='j')openTray(tray.hidden)
  if(e.key>='1'&&e.key<='6'&&e.key.length===1)chooseToy(Number(e.key)-1)
  if(toy===5&&e.code==='Space'&&e.target===document.body){e.preventDefault();takePhoto()}
}
function setupPosters(){
  const cues=[...document.querySelectorAll('aside .cue')]
  let active=0
  setInterval(()=>{
    if(album.open||document.hidden||toy>=0||!tray.hidden||document.body.classList.contains('clean'))return
    cues[active].hidden=true
    active=(active+1)%cues.length
    const cue=cues[active]
    cue.hidden=false
    if(reduced.matches)return
    cue.animate([{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:420,easing:'ease-out'})
    const path=cue.querySelector('path')
    const length=path.getTotalLength()
    path.animate([{strokeDashoffset:length,strokeDasharray:String(length)},{strokeDashoffset:0,strokeDasharray:String(length)}],{duration:650,easing:'ease-out'})
  },5200)
}
function setupPlay(){
  setupBook()
  if(touchScreen.matches){
    $('.cue.call span').textContent='Toca dos veces mi frente'
    $('.cue.circles span').textContent='Dibuja un círculo con el dedo'
    $('#tray small').textContent='Elige un objeto y arrástralo con el dedo'
  }
  setupPosters()
  window.addEventListener('pointerup',e=>{if(e.pointerType==='touch')hoverSince=0})
  document.documentElement.addEventListener('pointerleave',leaveScene)
  document.documentElement.addEventListener('pointerenter',returnToScene)
  window.addEventListener('blur',leaveScene)
  window.addEventListener('focus',returnToScene)
  playButton.onclick=()=>openTray(tray.hidden)
  $('#putAway').onclick=()=>chooseToy(-1)
  $('#clean').onclick=()=>cleanView(!document.body.classList.contains('clean'))
  $('#photo button').onclick=()=>{$('#photo').hidden=true}
  window.addEventListener('keydown',shortcuts)
  document.addEventListener('pointerdown',e=>{
    if(!$('#play').contains(e.target))openTray(false)
  })
  renderer.domElement.addEventListener('click',()=>{
    if(toy===5)takePhoto()
  })
  setupDust()
}

const dustLayers=[]
function setupDust(){
  const dust=$('#dust')
  const layers=[
    {count:80,size:1.6,speed:30,opacity:.55},
    {count:42,size:3.1,speed:20,opacity:.85},
    {count:14,size:7,speed:14,opacity:.42}
  ]
  layers.forEach(({count,size,speed,opacity},depth)=>{
    const layer=document.createElement('div')
    layer.className='dust-layer'
    for(let i=0;i<count;i++){
      const dot=document.createElement('span')
      const r=size*(.65+Math.random()*.77)
      const period=speed*(.75+Math.random()*.65)
      Object.assign(dot.style,{
        left:Math.random()*100+'%',top:Math.random()*100+'%',
        width:r+'px',height:r+'px',
        animationDuration:period+'s',animationDelay:-Math.random()*period*2+'s'
      })
      dot.style.setProperty('--sway',(Math.random()-.5)*95+'px')
      dot.style.setProperty('--rise',-(55+Math.random()*135)+'px')
      dot.style.setProperty('--shine',opacity*(.55+Math.random()*.45))
      layer.append(dot)
    }
    dust.append(layer)
    dustLayers.push(layer)
  })
}
function moveDust(x,y){
  dustLayers.forEach((layer,i)=>{
    const distance=[5,14,30][i]
    layer.style.transform='translate3d('+(-x*distance)+'px,'+(y*distance)+'px,0)'
  })
}
function enterScene(){
  if(reduced.matches)return
  renderer.domElement.animate([{opacity:.05,scale:1.074,filter:'blur(8px)'},{opacity:1,scale:1,filter:'blur(0px)'}],{duration:510,easing:'ease-out'})
  $('main').animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:560,easing:'ease-out'})
  $('.swash').animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:440,delay:260,fill:'backwards'})
  $('aside').animate([{opacity:0},{opacity:1}],{duration:520,delay:360,fill:'backwards'})
}
