// Geometry exported by tools/minuto.py. One indexed batch per material.
function createWatchViewer(host, models, pieces, stopGallery){
 const T=window.THREE
 const canvas=host.querySelector('canvas'), tools=host.querySelector('#orbit')
 const open=host.querySelector('#explore'), reset=host.querySelector('#reset')
 const status=host.querySelector('#hint')
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-3,3,3,-3,.01,100)
 camera.position.z=20
 const body=new T.Group()
 scene.add(body)
 let renderer, current, frame, drag, failed=false
 let yaw=0, pitch=0, zoom=1, on=false, shape=0
 const cache=new Map()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let exchange, request=0
 // Split the Blender material batches at the spring bars and crown stem.
 function removableParts(group,edge,bandsOnly=false){
  const upper=new T.Group(),lower=new T.Group(),crown=new T.Group()
  crown.position.z=.49
  const parts=[upper,lower,crown]
  const batches=group.children.slice(0,5)
  group.add(...parts)
  batches.forEach((mesh,i)=>{
   const geo=mesh.geometry,indices=geo.index.array,pos=geo.attributes.position
   const keep=[],sets=[[],[],[]]
   for(let j=0;j<indices.length;j+=3){
    const v=indices[j]
    const dest=bandsOnly||i>=3 ? sets[pos.getY(v)>0?0:1] :
     pos.getX(v)>edge+(i===2 ? .2 : .1) ? sets[2] : keep
    dest.push(v,indices[j+1],indices[j+2])
   }
   if(keep.length)geo.setIndex(keep)
   else group.remove(mesh)
   sets.forEach((ids,n)=>{
    if(!ids.length)return
    const part=new T.BufferGeometry()
    for(const [key,attr] of Object.entries(geo.attributes))part.setAttribute(key,attr)
    part.setIndex(ids)
    const piece=new T.Mesh(part,mesh.material.clone())
    if(n===2)piece.position.z=-.49
    parts[n].add(piece)
   })
  })
  return parts
 }
 const button=id=>host.querySelector('#'+id)
 const material=options=>new T.MeshStandardMaterial(options)
 function texture(w,h,draw){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  draw(c.getContext('2d'))
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  return map
 }
 function studio(){
  renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
  const env=texture(1024,512,ctx=>{
   const g=ctx.createLinearGradient(0,0,0,512)
   for(const [t,c] of [[0,'#fff'],[.32,'#a4a4ab'],[.48,'#292a30'],[.54,'#151616'],[.86,'#dfd8ce'],[1,'#85858a']])g.addColorStop(t,c)
   ctx.fillStyle=g;ctx.fillRect(0,0,1024,512)
   for(const [x,y,w,h,c] of [[20,90,90,240,'#fff'],[150,75,28,320,'#fff'],[235,30,85,268,'#16171a'],[355,105,159,230,'#fff'],[532,80,40,360,'#16171b'],[613,180,60,220,'#fff'],[699,40,24,370,'#fff'],[800,100,130,300,'#18191d'],[960,80,35,240,'#fff']]){
    ctx.fillStyle=c;ctx.fillRect(x,y,w,h)
   }
  })
  env.mapping=T.EquirectangularReflectionMapping
  scene.environment=env
  for(const [x,y,z,p] of [[-4,5,7,1.35],[4,-3,1,.65],[1,4,-4,.8]]){
   const light=new T.DirectionalLight(0xfffcf6,p)
   light.position.set(x,y,z);scene.add(light)
  }
  new ResizeObserver(resize).observe(host)
  resize()
 }
 function resize(){
  const {clientWidth:w,clientHeight:h}=host
  if(!w||!h||!renderer)return
  renderer.setSize(w,h,false)
  const scale=3.12/Math.min(w,h)
  Object.assign(camera,{left:-w*scale,right:w*scale,bottom:-h*scale,top:h*scale})
  draw()
 }
 function draw(){
  if(!on||!renderer||frame||!current)return
  frame=requestAnimationFrame(()=>{
   frame=0
   const pull=exchange?.pull||0
   // Reveal the stem even when looking straight down the crown axis.
   const tilt=exchange?.crownChange ? .55*Math.sin(yaw)*Math.cos(2*yaw)*pull : 0
   body.rotation.set(pitch,yaw+tilt,0,'XYZ')
   camera.zoom=zoom+(Math.min(zoom,.71)-zoom)*pull
   if(exchange?.incoming){
    const {incoming,slide}=exchange
    incoming.rotation.copy(body.rotation)
    const span=camera.right/camera.zoom+3.4
    body.position.x=-span*slide
    incoming.position.x=span*(1-slide)
   }
   camera.updateProjectionMatrix()
   renderer.render(scene,camera)
  })
 }
 function decode(buffer,group,materials){
  const view=new DataView(buffer)
  let offset=0
  for(const mat of materials){
   const count=view.getUint32(offset,true),size=view.getUint32(offset+4,true)
   offset+=8
   const raw=new Int16Array(buffer,offset,count*6)
   offset+=raw.byteLength
   const pos=new Float32Array(count*3),norm=new Float32Array(count*3)
   for(let i=0;i<count;i++)for(let j=0;j<3;j++){
    pos[3*i+j]=raw[6*i+j]/4000
    norm[3*i+j]=raw[6*i+j+3]/32767
   }
   const geometry=new T.BufferGeometry()
   geometry.setAttribute('position',new T.BufferAttribute(pos,3))
   geometry.setAttribute('normal',new T.BufferAttribute(norm,3))
   geometry.setIndex(new T.BufferAttribute(new Uint16Array(buffer,offset,size),1))
   offset+=size*2
   group.add(new T.Mesh(geometry,mat))
  }
 }
 function make(k,buffer){
  const group=new T.Group()
  group.position.z=-.34
  const {w,h,r}=models[k],x=w/100,y=h/100
  const steel=material({metalness:1,roughness:.16,color:0xf4f3ef})
  const brush=material({metalness:.9,roughness:.34,color:0xbfc1c4})
  const black=material({metalness:.55,roughness:.29,color:0x242529})
  const grain=texture(256,256,ctx=>{
   const noise=ctx.createImageData(256,256)
   for(let i=0;i<noise.data.length;i+=4){
    const c=145+Math.random()*110
    noise.data.set([c,c,c,255],i)
   }
   ctx.putImageData(noise,0,0)
  })
  grain.wrapS=grain.wrapT=T.RepeatWrapping
  const band=material({roughness:.75,map:grain,bumpMap:grain,bumpScale:.004})
  const thread=material({roughness:.85})
  decode(buffer,group,[steel,brush,black,band,thread])
  const strap=group.children[3].geometry,points=strap.attributes.position
  const uv=[]
  for(let i=0;i<points.count;i++)uv.push(points.getX(i)/2,(points.getY(i)-points.getZ(i)*Math.sign(points.getY(i)))/2)
  strap.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const parts=removableParts(group,x+.21)
  const styles=[parts.slice(0,2).map(half=>half.children.slice())]
  function dress(value){
   const kind=Math.floor(value/4),color=value%4
   if(!styles[kind]){
    // The exported bands use the circular case as their attachment datum.
    const delta=(h-models[0].h)/100
    styles[kind]=bandMeshes.get(kind).map((half,i)=>half.children.map(mesh=>{
     const copy=mesh.clone()
     copy.material=mesh.material.clone()
     copy.position.y=i===0?delta:-delta
     return copy
    }))
   }
   const base=kind===1 ? [0xd98b52,0x535459,0x548c73,0xe2e4e6] :
    [0x8b4823,0x222123,0x214537,0xb7bdc3]
   const accent=kind===0 ? [0xdbac79,0x595557,0x8c9c82,0xe1e3e5] : base
   styles[kind].forEach((meshes,i)=>{
    parts[i].clear()
    parts[i].add(...meshes)
    meshes[0].material.color.setHex(base[color])
    meshes[1].material.color.setHex(accent[color])
   })
  }
  function add(geo,mat,z,u=0,v=0){
   const obj=new T.Mesh(geo,mat)
   obj.position.set(u,v,z);group.add(obj);return obj
  }
  function plate(inset,z,depth,mat){
   const a=x-inset,b=y-inset,c=Math.min(a,b,Math.max(.055,r/100-inset))
   const path=new T.Shape()
   for(let i=0;i<4;i++)path.absarc((a-c)*[1,-1,-1,1][i],(b-c)*[1,1,-1,-1][i],c,i*Math.PI/2,(i+1)*Math.PI/2,false)
   add(new T.ExtrudeGeometry(path,{depth,bevelSegments:4,bevelThickness:.016,bevelSize:.014,curveSegments:26}),mat,z)
  }
  plate(-.061,.093,.466,brush)
  plate(-.026,.061,.03,black)
  plate(.002,.021,.045,steel)
  const back=material({metalness:.78,roughness:.43})
  plate(.063,-.012,.037,back)
  const label=texture(1024,1024,ctx=>{
   ctx.translate(512,512)
   ctx.fillStyle=ctx.strokeStyle='#fff'
   ctx.textAlign='center'
   ctx.font='bold 142px Arial';ctx.fillText('minuto.',0,18)
   ctx.font='38px monospace';ctx.fillText('S E R I E   0 1',0,119)
   ctx.lineWidth=3
   ctx.beginPath();ctx.arc(0,0,429,0,Math.PI*2);ctx.stroke()
   const text='DONOSTIA    •    ACERO INOXIDABLE    •    M 0'+(k+1)+'    •    CUARZO    •    '
   ctx.font='bold 32px monospace'
   for(const ch of text){ctx.fillText(ch,0,-353);ctx.rotate(2*Math.PI/text.length)}
  })
  const engraving=add(new T.PlaneGeometry(2.12,2.12),new T.MeshBasicMaterial({map:label,transparent:true}),-.032)
  engraving.rotation.y=Math.PI
  for(const sx of [-1,1])for(const sy of [-1,1]){
   const u=sx*(k?x-.235:1.04),v=sy*(k?y-.235:1.04)
   add(new T.CircleGeometry(.091,36),black,-.031,u,v).rotation.y=Math.PI
   add(new T.CircleGeometry(.075,36),brush,-.035,u,v).rotation.y=Math.PI
   add(new T.BoxGeometry(.115,.015,.006),black,-.038,u,v).rotation.z=sx*sy*.67
  }
  const face=new T.MeshBasicMaterial({alphaTest:.5})
  const panel=add(new T.PlaneGeometry(6.4,6.4),face,.584)
  panel.visible=false
  const hands=new T.Group()
  group.add(hands)
  const handMat=material({metalness:.28,roughness:.45})
  const secondMat=new T.MeshBasicMaterial()
  const pointers=[x*.54,x*.82,x-.22].map((len,i)=>{
   const hand=new T.Group(),width=[.106,.075,.025][i]
   const needle=new T.Mesh(new T.BoxGeometry(width,len+.14,.01),i===2?secondMat:handMat)
   needle.position.y=(len-.14)/2
   hand.position.z=.597+i*.014;hand.add(needle);hands.add(hand)
   return hand
  })
  add(new T.CircleGeometry(.081,40),handMat,.636)
  add(new T.CircleGeometry(.039,40),secondMat,.638)
  let last=''
  const metals=[0xf4f3ef,0xf6c55e,0xf6ac8f,0x35373c]
  function paintCap(){
   for(const mesh of parts[2].children){
    const mat=mesh.material
    // Keep the gasket dark on every finish.
    if(mat.metalness<.9)continue
    mat.color.setHex(metals[index('crownFinish')])
    if(mat.roughness>.3)mat.color.multiplyScalar(.72)
   }
  }
  function update(){
   const finish=index('caseFinish')
   steel.color.setHex(metals[finish])
   brush.color.copy(steel.color).multiplyScalar(.68)
   back.color.copy(steel.color).multiplyScalar(.85)
   engraving.material.color.setHex(finish===3?0xc2c3c6:0x37383a)
   paintCap()
   const source=pieces[k].querySelector('svg')
   const needles=source.querySelectorAll('.hand')
   handMat.color.set(needles[0].getAttribute('fill'))
   secondMat.color.set(needles[2].getAttribute('fill'))
   const id=[index('face'),index('print'),index('printColor')].join('-')
   if(last===id)return
   last=id
   const svg=source.cloneNode(true)
   svg.setAttribute('width',1536);svg.setAttribute('height',1536)
   svg.querySelectorAll('text').forEach(t=>{
    if(!t.getAttribute('font-family')?.includes('Georgia'))t.setAttribute('font-family','Arial, sans-serif')
    if(t.textContent==='minuto.')t.setAttribute('font-weight','bold')
   })
   svg.querySelectorAll('.hand,.pivot').forEach(n=>n.remove())
   const img=new Image()
   img.onload=()=>{
    if(last!==id)return
    if(face.map)face.map.dispose()
    face.map=new T.Texture(img);face.map.colorSpace=T.SRGBColorSpace
    face.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
    face.map.needsUpdate=face.needsUpdate=true
    panel.visible=true;draw()
   }
   img.onerror=fallback
   img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))
  }
  // Keep the original cap separate so a fitted watch can also donate its design.
  const template=parts[2].children.slice()
  parts[2].clear()
  const caps=new Map()
  function fit(source){
   if(!caps.has(source.k)){
    caps.set(source.k,source.template.map(original=>{
     const mesh=original.clone()
     mesh.material=original.material.clone()
     mesh.position.x=(w-models[source.k].w)/100
     return mesh
    }))
   }
   parts[2].clear()
   parts[2].add(...caps.get(source.k))
   paintCap()
   this.knob=source.k
  }
  return {group,update,pointers,parts,dress,k,template,fit}
 }
 function syncHands(model){
  pieces[model.k].querySelectorAll('.hand').forEach((el,i)=>{
   model.pointers[i].rotation.z=-parseFloat(el.getAttribute('transform').slice(7))*Math.PI/180
  })
 }
 function tick(){
  if(!current||!on)return
  syncHands(current)
  draw()
 }
 function install(model,value,source){
  model.fit(source)
  body.clear();body.add(model.group)
  current=model
  current.band=value
  current.dress(value)
  current.update();tick()
 }
 function ease(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 function pose(model,t,{bandChange,crownChange}){
  // t is the distance from the assembled position, from 0 to 1.
  model.parts.forEach((part,i)=>{
   if(i===2 ? !crownChange : !bandChange)return
   const d=ease((t-i*.045)/.88)
   if(i===2){
    part.position.x=1.1*d
    part.rotation.x=d*Math.PI*2
   }else{
    const sign=i===0?1:-1
    part.position.y=sign*d*1.65
    part.position.z=.38*d
    part.rotation.x=sign*d*.22
   }
   const opacity=1-ease((d-.55)/.45)
   for(const mesh of part.children){
    const mat=mesh.material
    mat.opacity=opacity
    if(mat.transparent!==(opacity<1)){
     mat.transparent=opacity<1;mat.needsUpdate=true
    }
   }
  })
 }
 function finish(){
  if(!exchange)return
  const {model,value,source,id,incoming}=exchange
  cancelAnimationFrame(id)
  pose(current,0,exchange)
  if(incoming){
   pose(model,0,exchange)
   scene.remove(incoming)
   body.position.x=0
  }
  exchange=null
  install(model,value,source)
 }
 function replace(model,value,source){
  const whole=model!==current
  const bandChange=whole||current.band!==value
  const crownChange=whole||current.knob!==source.k
  if(!bandChange&&!crownChange){current.update();tick();return}
  const move=exchange={model,value,source,bandChange,crownChange,pull:0,slide:0}
  if(whole){
   model.fit(source)
   model.dress(value)
   model.update()
   syncHands(model)
   move.incoming=new T.Group()
   move.incoming.add(model.group)
   scene.add(move.incoming)
  }
  const duration=whole?1500:1000
  let startTime
  function step(now){
   startTime??=now
   const progress=(now-startTime)/duration
   if(progress>=1||reduced.matches){finish();return}
   const distance=Math.min(progress,1-progress)
   move.pull=ease(distance/.24)
   if(whole){
    move.slide=ease((progress-.32)/.36)
    pose(current,progress/.43,move)
    pose(model,(1-progress)/.43,move)
   }else{
    if(progress>=.5&&current.band!==value){
     current.band=value
     current.dress(value)
    }
    if(progress>=.5&&current.knob!==source.k)current.fit(source)
    pose(current,distance*2,move)
   }
   draw()
   move.id=requestAnimationFrame(step)
  }
  move.id=requestAnimationFrame(step)
 }
 function load(k){
  if(!cache.has(k))cache.set(k,fetch('../relojes/caja'+k+'.bin').then(r=>{
   if(!r.ok)throw Error('Modelo no disponible')
   return r.arrayBuffer()
  }).then(data=>make(k,data)))
  return cache.get(k)
 }
 const bandMeshes=new Map()
 function loadBand(value){
  const kind=Math.floor(value/4)
  if(!kind)return
  const key='band'+kind
  if(!cache.has(key))cache.set(key,fetch('../relojes/correa'+kind+'.bin').then(r=>{
   if(!r.ok)throw Error('Correa no disponible')
   return r.arrayBuffer()
  }).then(data=>{
   const group=new T.Group()
   const finishes=kind===1 ? [{metalness:1,roughness:.31},{metalness:1,roughness:.17}] :
    [{roughness:.58},{roughness:.53}]
   decode(data,group,finishes.map(material))
   bandMeshes.set(kind,removableParts(group,0,true).slice(0,2))
  }))
  return cache.get(key)
 }
 const bandValue=()=>4*index('material')+index('band')
 async function select(k,animate=false,oldBand=bandValue(),oldKnob=index('knob')){
  const previous=shape, token=++request
  shape=k
  finish()
  const entering=!on&&animate&&!failed&&!reduced.matches
  if(entering){on=true;open.hidden=true;tools.hidden=false}
  if(!on)return
  try{
   if(!renderer)studio()
   const value=bandValue()
   const [model,source,old,oldSource]=await Promise.all([
    load(k),load(index('knob')),entering?load(previous):null,entering?load(oldKnob):null,
    loadBand(value),entering?loadBand(oldBand):null
   ])
   if(!on||token!==request)return
   if(old)install(old,oldBand,oldSource)
   if(current&&animate&&!reduced.matches)replace(model,value,source)
   else install(model,value,source)
   host.classList.add('orbiting')
  }catch(error){console.warn(error);fallback()}
 }
 function fallback(){
  failed=true;front()
  open.hidden=true
  status.textContent='Vista frontal · 3D no disponible'
 }
 function front(){
  request++;finish()
  on=false;pitch=yaw=0;zoom=1
  host.classList.remove('orbiting')
  tools.hidden=true;open.hidden=false
 }
 function start(){
  if(failed)return
  stopGallery()
  if(!on){on=true;open.hidden=true;tools.hidden=false;select(shape)}
 }
 function setZoom(z){zoom=Math.min(3,Math.max(.65,z));draw()}
 open.onclick=()=>{start();yaw=-.83;pitch=.21;draw()}
 reset.onclick=front
 button('closer').onclick=()=>setZoom(zoom*1.25)
 button('farther').onclick=()=>setZoom(zoom/1.25)
 button('side').onclick=()=>{yaw=-1.42;pitch=.08;zoom=1.9;draw()}
 button('rear').onclick=()=>{yaw=Math.PI;pitch=0;zoom=1.01;draw()}
 host.addEventListener('pointerdown',e=>{
  if(failed||drag||e.button!==0||e.target.closest('button,a'))return
  drag={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId}
  host.setPointerCapture(e.pointerId)
 })
 host.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!on&&Math.hypot(dx,dy)<3)return
  start()
  const speed=2*Math.PI/Math.max(350,host.clientWidth*.9)
  yaw=drag.yaw+dx*speed;pitch=drag.pitch+dy*speed
  draw()
 })
 host.addEventListener('lostpointercapture',e=>{if(drag?.id===e.pointerId)drag=null})
 host.addEventListener('wheel',e=>{
  if(!on||e.ctrlKey)return
  e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*.0015))
 },{passive:false})
 host.addEventListener('keydown',e=>{
  if(!on)return
  const moves={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}
  if(e.key==='Escape')front()
  if(!moves[e.key])return
  e.preventDefault();e.stopImmediatePropagation()
  const [dx,dy]=moves[e.key];yaw+=dx;pitch+=dy;draw()
 },true)
 canvas.addEventListener('webglcontextlost',fallback)
 return {select,tick,front}
}
