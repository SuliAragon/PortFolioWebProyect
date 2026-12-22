const $=s=>document.querySelector(s),T=THREE
const renderer=new T.WebGLRenderer({canvas:$('canvas'),antialias:true,alpha:true,powerPreference:"high-performance"})
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,60)
camera.position.z=15
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
// Soft sky bounce and a warmer floor. Keep the shadow side darker than the key.
const sky=new T.HemisphereLight(0xe3edff,0xffbfaa,.726)
scene.add(sky)
renderer.toneMapping=T.ACESFilmicToneMapping
renderer.toneMappingExposure=1.03
function light(color,power,x,y,z){
  const l=new T.DirectionalLight(color,power)
  l.position.set(x,y,z);scene.add(l);return l
}
const key=light(0xfff1de,2.58,-6.8,5.5,4.7)
key.castShadow=true;key.shadow.mapSize.set(1024,1024)
key.shadow.normalBias=.021;key.shadow.bias=-.0002
light(0xffdbac,4.25,4.8,3.1,-5.7)
light(0xcddeff,.515,5,1.5,4)
// Large studio panels reflected in eyes, metal and the wet nose.
function studioReflections(){
  const studio=new T.Scene()
  const panel=(x,y,z,w,h,energy)=>{
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(energy,energy,energy)}))
    mesh.position.set(x,y,z);mesh.lookAt(0,0,0);studio.add(mesh)
  }
  panel(-4,3,5,3.4,4.8,2.5)
  panel(5,1,3,1.1,4.2,1.35)
  panel(3,5,-4,4,2,2.2)
  const pmrem=new T.PMREMGenerator(renderer)
  scene.environment=pmrem.fromScene(studio,.035).texture
  pmrem.dispose()
  studio.children.forEach(o=>{o.geometry.dispose();o.material.dispose()})
}
studioReflections()
function group(parent){const g=new T.Group();parent.add(g);return g}
function decode(s,type){
  return new type(Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer)
}
// Rounded cells on the nose break up the reflection of the softbox.
const noseShader=`
vec2 uvN=vec2(vLocal.x+.4*vLocal.z,vLocal.y-.35*vLocal.z)*46.;
vec2 cell=floor(uvN), local=fract(uvN), closest=vec2(4.);
for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec2 offset=vec2(float(i),float(j));
  vec2 seed=cell+offset;
  vec2 jitter=fract(sin(vec2(dot(seed,vec2(127.1,311.7)),dot(seed,vec2(269.5,183.3))))*43758.54);
  vec2 delta=local-offset-.19-.62*jitter;
  if(dot(delta,delta)<dot(closest,closest))closest=delta;
}
float bump=1.-smoothstep(.2,.72,length(closest));
diffuseColor.rgb*=.74+.4*bump;
`
const eyeShader=`
vec2 uvEye=(vLocal.xy-info.xy)/info.zw;
float edge=pow(max(.00001,1.-uvEye.x*uvEye.x),dog>.5?.58:.52);
uvEye.y-=.035*side*uvEye.x/info.w;
vec2 iris=(uvEye-aim+vec2((dog>.5?.063:.035)*side,0.))*vec2(info.z/info.w,1.);
if(dog>.5)iris.y+=.16*side*uvEye.x;
float r=length(iris)/(dog>.5?1.009:1.04);
float angle=atan(iris.y,iris.x);
float streaks=.84+.11*sin(angle*96.+sin(angle*33.)*5.)+.08*sin(angle*157.);
vec3 hue=dog>.5?vec3(.445,.163,.036):vec3(.404,.18,.88);
vec3 pigment=hue*streaks*(.53-.48*iris.y)*(1.-smoothstep(.72,1.,r));
pigment=mix(vec3(.009,.004,.009),pigment+.013,smoothstep(.57+pupil,.63+pupil,r));
if(dog>.5){
  float fibres=sin(angle*71.+4.*sin(angle*33.)+r*8.);
  float amber=smoothstep(.57+pupil,.745+pupil*.7,r)*(1.-smoothstep(.755,.946,r));
  pigment+=vec3(.29,.105,.018)*amber*(.51-.43*iris.y)*(.86+.36*fibres);
}
vec3 base=mix(pigment,dog>.5?vec3(.812,.711,.617):vec3(1.,.93,.98),smoothstep(.97,1.,r));
base*=.395+.605*smoothstep(.0,.54,edge-uvEye.y);
base+=vec3(.093,.109,.15)*smoothstep(.1,.8,iris.y)*step(r,1.);
if(dog>.5){
  iris+=.23*aim;
  base+=vec3(.212,.256,.29)*exp(-17.*dot(iris+vec2(.35,-.21),iris+vec2(.35,-.21)));
  base+=vec3(.33,.21,.11)*(1.-smoothstep(.0,.068,abs(uvEye.y+edge-.071)))*(1.-abs(uvEye.x));
}
base+=1.92*(1.-smoothstep(.147,.173,distance(iris,vec2(-.29,dog>.5?-.035:.37))));
base+=.83*(1.-smoothstep(.061,.085,distance(iris,vec2(.34,-.32))));
base+=.97*(1.-smoothstep(.035,.056,distance(iris,vec2(-.52,dog>.5?-.08:.23))));
diffuseColor.rgb=base;
`
function softenShadows(mat){
  const customize=mat.onBeforeCompile
  const key=mat.customProgramCacheKey()
  mat.customProgramCacheKey=()=>key+'-soft'
  mat.onBeforeCompile=function(shader,renderer){
    customize.call(this,shader,renderer)
    const source=T.ShaderChunk.shadowmap_pars_fragment
    const start=source.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )')
    const end=source.indexOf('#elif',start+1)
    if(start<0||end<0)return
    const filter=`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
      vec2 d=vec2(1.7,-1.7)/shadowMapSize;
      shadow=.2*(texture2DCompare(shadowMap,shadowCoord.xy,shadowCoord.z)
        +texture2DCompare(shadowMap,shadowCoord.xy+d.xx,shadowCoord.z)
        +texture2DCompare(shadowMap,shadowCoord.xy-d.xx,shadowCoord.z)
        +texture2DCompare(shadowMap,shadowCoord.xy+d.xy,shadowCoord.z)
        +texture2DCompare(shadowMap,shadowCoord.xy-d.xy,shadowCoord.z));
    `
    shader.fragmentShader=shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',source.slice(0,start)+filter+source.slice(end))
  }
}
function material(kind,eye,person){
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,envMapIntensity:kind==="metal"?.74:.31,
    roughness:({lens:.218,metal:.33,ceramic:.39,eye:.32,hair:.43,fur:.97,nose:.265})[kind]||.69,
    metalness:kind==='metal'?.36:0})
  if(kind==='glint'||kind==='light')return new T.MeshBasicMaterial({vertexColors:true})
  if(kind==='metal'&&person.name==='Tayra'){
    mat.metalness=.26
    mat.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        float band=dot(normal,vec3(-.86,.52,0.));
        outgoingLight+=vec3(.39,.25,.07)*(.16+.85*exp(-24.*pow(abs(band-.13),2.)));
        #include <opaque_fragment>`)
    }
  }
  if(eye||kind==='nose'||kind==='fur'||kind==='lid'||kind==='weave'){
    mat.customProgramCacheKey=()=>kind
    mat.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 vLocal;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLocal=position;')
      let f='varying vec3 vLocal;\n'+shader.fragmentShader
      if(eye){
        Object.assign(shader.uniforms,{info:{value:new T.Vector4(...eye.slice(0,4))},side:{value:eye[4]},dog:{value:eye[5]},aim:{value:person.aim},pupil:person.pupil})
        f='uniform vec4 info;uniform float side,dog,pupil; uniform vec2 aim;\n'+f.replace('#include <color_fragment>',eyeShader)
      }else{
        f=f.replace('#include <color_fragment>',`#include <color_fragment>
          vec3 q=floor(vLocal*vec3(179.,${kind==='fur'?'63.':'185.'},159.));
          float grain=fract(sin(dot(mod(q,256.),vec3(42.11,18.42,57.831)))*1884.);
          diffuseColor.rgb*=.89+.22*grain;`)
        if(kind==='nose'){
          f=f.replace('#include <color_fragment>','#include <color_fragment>\n'+noseShader)
             .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+vec3(closest*.32,(grain-.5)*.09));')
        }
        if(kind==='weave')f=f.replace('#include <color_fragment>',`#include <color_fragment>
          vec2 cloth=vec2(atan(vLocal.x,vLocal.z+.16)*68.,vLocal.y*51.);
          diffuseColor.rgb*=.86+.145*sin(6.283*cloth.x)*sin(6.283*cloth.y);`)
      }
      shader.fragmentShader=f
    }
  }
  return mat
}
// Keep the iris round as the lid moves over it. Blender exports the
// upper rim and its crease separately so both can follow the same arc.
function makeLid(geo,rim){
  const pos=geo.attributes.position,rest=pos.array.slice()
  const side=Math.sign(rest[0]), weights=new Float32Array(pos.count)
  const heights=new Float32Array(pos.count),closure=new Float32Array(pos.count),slope=new Float32Array(pos.count)
  pos.setUsage(T.DynamicDrawUsage)
  for(let i=0;i<pos.count;i++){
    const u=(Math.abs(rest[i*3])-.737)/.327
    const edge=Math.pow(Math.max(0,1-u*u),.58)
    weights[i]=edge*(rim?1:1-Math.floor(i/92)/24)
    closure[i]=1.665+.035*u
    slope[i]=.153*u
    heights[i]=(rest[i*3+1]-.205-.035*u)/.218
  }
  return (turn,lift,blink,wide=0,offsetBlink=blink)=>{
    if(side>0)blink=offsetBlink
    const squint=.432-.068*side*Math.sign(turn)-.12*lift
    const eased=blink*blink*(3-2*blink)
    for(let i=0;i<pos.count;i++){
      const down=Math.abs(turn)*(squint-slope[i])-.298*wide
      const delta=(down+(closure[i]-down)*eased)*weights[i],j=i*3
      pos.array[j+1]=rest[j+1]-.218*delta
      pos.array[j+2]=rest[j+2]+.069*delta*(2*heights[i]-delta)
    }
    pos.needsUpdate=true
  }
}
// The same displacement drives skin and coat so fibres stay attached.
function faceMotion(material,region,expression){
  const customize=material.onBeforeCompile,key=material.customProgramCacheKey()
  material.customProgramCacheKey=()=>key+region
  material.onBeforeCompile=function(shader,renderer){
    customize.call(this,shader,renderer)
    shader.uniforms.emotion={value:expression}
    const forehead=`
      vec2 distanceToBrow=(abs(position.xy)-vec2(.55,.872))*vec2(2.1,5.6);
      float crease=sin(54.*position.y+4.*abs(position.x))*exp(-dot(distanceToBrow,distanceToBrow));
      transformed.z+=.038*crease*emotion.x*step(.4,position.z)*step(0.,position.y);
    `
    const cheek=`
      float cheek=smoothstep(.04,.77,abs(position.x))*(1.-smoothstep(-1.1,-.4,position.y));
      transformed.y+=cheek*(.108*emotion.y-.064*emotion.w);
      transformed.x+=.053*position.x*cheek*emotion.y;
      transformed.z+=.026*emotion.z*cheek;
    `
    shader.vertexShader='uniform vec4 emotion;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n'+(region==='Belfos'?cheek:forehead))
  }
}
function character(data,name,type,bg,light,accent){
  const root=group(scene),head=group(root)
  const p={name,type,bg,light,accent,root,head,eyes:[],lids:[],ears:[],brows:[],aim:new T.Vector2()}
  if(name==='Tayra'){
    p.chest=group(root)
    p.tag=group(p.chest);p.tag.position.set(0,-2.116,1.234)
    p.nose=group(head);p.nose.position.set(0,-.71,2.64)
    p.wind=new T.Vector2()
    p.pupil={value:0}
    p.whiskers=[]
    p.expression=new T.Vector4()
    p.jaw=group(head);p.jaw.position.set(0,-1.01,1.08)
    p.mouth=group(head);p.mouth.position.set(0,-1.24,2.1)
  }
  for(const [moving,label,kind,v,n,c,i,eye] of data){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(decode(v,Int16Array),a=>a/5100),3))
    geo.setAttribute('normal',new T.BufferAttribute(decode(n,Int8Array),3,true))
    geo.setAttribute('color',new T.BufferAttribute(Float32Array.from(decode(c,Uint8Array),a=>(a/255)**2),3))
    geo.setIndex(new T.BufferAttribute(decode(i,Uint16Array),1))
    const part=new T.Mesh(geo,material(kind,eye,p))
    if(name==='Tayra'&&['fur','weave','metal'].includes(kind))softenShadows(part.material)
    part.name=label;part.castShadow=part.receiveShadow=true
    let parent=moving?head:(p.chest||root)
    if(p.jaw&&(label==='Mandíbula'||label==='Sonrisa')){
      const hinge=label==='Mandíbula'?p.jaw:p.mouth
      parent=group(hinge);parent.position.copy(hinge.position).negate()
    }
    if(label==='Belfos'||label.startsWith('Máscara'))faceMotion(part.material,label,p.expression)
    if(['Medalla','Huella','Grabado','Anilla'].includes(label)){
      part.position.copy(p.tag.position).negate();p.tag.add(part)
    }else if(['Trufa','Narina','Ala nasal'].includes(label)){
      part.position.copy(p.nose.position).negate();p.nose.add(part)
    }else if(label==='Vibrisa'){
      const pivot=group(head)
      pivot.position.fromBufferAttribute(geo.attributes.position,0)
      part.position.copy(pivot.position).negate()
      pivot.add(part);p.whiskers.push(pivot)
    }else if(label==='Lengua'){
      p.tongue=group(head);p.tongue.position.set(0,-1.247,2.136)
      part.position.copy(p.tongue.position).negate();p.tongue.add(part)
      p.tongue.visible=false
    }else if(label==='Ceja de Tayra'){
      const side=Math.sign(geo.attributes.position.getX(0)),pivot=group(parent)
      pivot.position.set(.737*side,.637,1.25);part.position.copy(pivot.position).negate()
      pivot.userData.side=side;pivot.add(part);p.brows.push(pivot)
    }else if(label==='Párpado móvil'||label==='Borde superior'){
      parent.add(part)
      p.lids.push(makeLid(geo,label==='Borde superior'))
    }else if(eye||['Párpado','Pestaña'].includes(label)){
      const pivot=group(parent)
      pivot.position.y=name==='Tayra'?.205:-.174
      pivot.add(part);part.position.y=-pivot.position.y;pivot.userData.side=Math.sign(geo.attributes.position.getX(0));p.eyes.push(pivot)
    }else if(['Oreja','Antena','Muelle','Punta'].includes(label)){
      const pivot=group(parent),s=Math.sign(geo.attributes.position.getX(0))
      pivot.position.set(s*1.6,.89,0);part.position.copy(pivot.position).negate()
      pivot.add(part);pivot.userData.swing=spring();p.ears.push(pivot)
    }else parent.add(part)
    if(kind==='fur')coat(parent,geo,label,p.wind,p.expression)
  }
  return p
}
// Comb each region separately. Fibres widen at the dark root and taper
// into the backlight. Correlated direction changes create small tufts.
const coats=[],brush=new T.Vector3()
function coat(parent,geo,label,wind,expression){
  const ear=label==='Oreja',mask=label.startsWith('Máscara'),face=label==='Belfos'
  const count=ear?33000:mask?85000:face?35000:label==='Pecho'?42000:8000
  const p=new Float32Array(count*9),n=new Float32Array(p.length),c=new Float32Array(p.length)
  const flex=new Uint8Array(count*3)
  
  const {position,normal,color}=geo.attributes,idx=geo.index.array
  let seed=position.getX(0)<0?731:807
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const V=T.Vector3,v=new V(),a=new V(),b=new V(),u=new V(),d=new V(),flow=new V(),hue=new V()
  for(let j=0;j<count;j++){
    const i=3*Math.floor(rand()*idx.length/3),k=idx[i],f=rand(),g=rand()*(1-f)
    a.fromBufferAttribute(position,k);b.fromBufferAttribute(position,idx[i+1]);v.fromBufferAttribute(position,idx[i+2])
    v.multiplyScalar(g).addScaledVector(a,1-g-f).addScaledVector(b,f)
    d.fromBufferAttribute(normal,k).normalize()
    const {x,y,z}=v,s=Math.sign(x),ax=Math.abs(x)
    const tuft=Math.sin(x*28+y*9+Math.sin(z*12))*Math.cos(y*18-z*16),jitter=rand()-.5
    let size=label==='Pecho'?.191*Math.min(1,Math.max(.025,(Math.abs(y+2.035)-.17)*5)):.14
    if(ear){
      flow.set(.204*s+.29*Math.sin(y*4+x*6)+.13*Math.sin(15*x+4*y),-1,-.15)
      size=.273+.064*T.MathUtils.clamp(.34-y,0,1)
    }else if(mask){
      const orbit=Math.exp(-(((ax-.737)/.612)**2+((y-.205)/.58)**2))*Math.max(0,z)
      flow.set(x*1.35+.11*Math.sin(6*y)+.06,y>.12?1.13*y+.39:-.68,-.58)
      size=(.185+.088*T.MathUtils.clamp(ax-y*.17,0,1))*(1-.95*Math.min(orbit,1))
    }else if(face){
      flow.set(x*2,-.89-.6*y,-.25)
      size=.091+.089*Math.min(1,ax*1.48)
    }else flow.set(x*.57,-1,0)
    flow.addScaledVector(d,-flow.dot(d)).normalize()
    u.crossVectors(flow,d).normalize()
    flow.addScaledVector(u,.46*tuft+.38*jitter)
    const len=size*(.43+.75*rand()+.17*tuft)*(rand()>.976?1.43:1)
    const lift=len*(.32+.36*rand()),w=.005+.006*rand()
    hue.fromBufferAttribute(color,k).multiplyScalar(.76+rand()*.31+.144*tuft)
    if(mask){
      const contact=Math.exp(-((ax-1.26)**2/.033+(y-.08)**2/1.26))
      hue.multiplyScalar(1-.34*contact)
    }
    if(ear)hue.multiplyScalar(.94+.092*Math.cos(21*x+4*y+tuft))
    const base=j*3
    for(let t=0;t<3;t++){
      const m=t<2?0:1,offset=(base+t)*3
      a.copy(v).addScaledVector(d,-.006+lift*m*(1.68-.68*m))
        .addScaledVector(flow,len*m).addScaledVector(u,(t%2?1:-1)*w*(1-m)+len*m*m*jitter*.32)
      flex[base+t]=Math.min(255,m*m*len*705)
      a.toArray(p,offset)
      b.copy(d).addScaledVector(u,jitter*.32+.132*tuft).addScaledVector(flow,-.09).normalize().toArray(n,offset)
      b.copy(hue).multiplyScalar(.52+m*.974).toArray(c,offset)
    }

  }
  const strands=new T.BufferGeometry()
  strands.setAttribute("flex",new T.BufferAttribute(flex,1,true))
  coats.push(strands)
  for(const [key,data] of Object.entries({position:p,normal:n,color:c}))strands.setAttribute(key,new T.BufferAttribute(data,3))
  const mat=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.89,envMapIntensity:.12,vertexColors:true})
  mat.onBeforeCompile=shader=>{
    shader.uniforms.wind={value:wind}
    shader.uniforms.brush={value:brush}
    shader.vertexShader='uniform vec2 wind; uniform vec3 brush; attribute float flex;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      transformed.xy+=wind*flex*(.79+.21*sin(position.y*9.+position.x*16.));
      vec2 delta=position.xy-brush.xy;
      float pressure=brush.z*flex*max(0.,1.-dot(delta,delta)*2.6)*step(.3,position.z);
      transformed.xy+=delta*pressure*.84;
      transformed.z-=.077*pressure;`)
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=faceDirection;')
      .replace('#include <opaque_fragment>',`
         float softEdge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
         float sheen=pow(max(0.,dot(normal,normalize(vec3(-.4,.78,.42)))),8.);
         outgoingLight+=diffuseColor.rgb*(.12*sheen);
         outgoingLight+=softEdge*vec3(1.,.72,.44)*(.026+.75*max(0.,normal.x*.68+normal.y*.74));
         #include <opaque_fragment>`)
  }
  softenShadows(mat)
  if(mask||face)faceMotion(mat,label,expression)
  const coat=new T.Mesh(strands,mat)
  coat.receiveShadow=true
  if(ear){
    const pivot=parent.children.at(-1)
    coat.position.copy(pivot.position).negate();pivot.add(coat)
  }else parent.add(coat)
}
const current=character(cast.Tayra,'Tayra','Beagle','#050b19','#224563','#265276')
window.cast=null
function frame(height,offsetX,offsetY,aspect){
  camera.left=-height*aspect/2;camera.right=-camera.left
  camera.top=height/2;camera.bottom=-camera.top
  camera.position.set(offsetX,offsetY,15);camera.updateProjectionMatrix()
}
renderer.setSize(180,180,false)
current.root.visible=false
const toys=makeToys(T,scene,renderer,camera)
current.root.visible=true
let originX,originY,unit,tx=0,ty=0,x=0,y=0,gx=0,gy=0
const portrait=matchMedia('(max-aspect-ratio:6/5)')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
// Reduce fill rate and strand count only when sustained frame times demand it.
let quality=0,windowStart=0,frames=0,headroom=0,fps=0
function tune(t){
  if(!windowStart)windowStart=t
  frames++
  if(t-windowStart<1600)return
  fps=1000*(frames-1)/(t-windowStart)
  windowStart=frames=0
  if(document.hidden||fps<2)return
  headroom=fps>58?headroom+1:0
  const next=quality+(fps<52&&quality<3?1:headroom>=8&&quality>0?-1:0)
  if(next!==quality){
    quality=next;headroom=0;resize()
  }
}
function resize(){
  const w=innerWidth,h=innerHeight
  const pixels=[2450000,1650000,1050000,640000][quality]
  const ratio=Math.min(devicePixelRatio,touchScreen.matches?1.45:1.65,Math.sqrt(pixels/(w*h)),[1.65,1.25,1,.8][quality])
  if(renderer.getPixelRatio()!==ratio)renderer.setPixelRatio(ratio)
  for(const geo of coats)geo.setDrawRange(0,3*Math.floor(geo.attributes.position.count/3*[1,.82,.62,.42][quality]))
  renderer.setSize(w,h,false)
  unit=portrait.matches?Math.min(w/5.38,h/10.46):Math.min(w/10.15,h/6.84)
  originX=w*(portrait.matches?.5:.55);originY=h*(portrait.matches?.494:.37)
  frame(h/unit,(w/2-originX)/unit,(originY-h/2)/unit,w/h)
}
  for(const key of ['bg','light','accent'])document.body.style.setProperty('--'+key,current[key])
function point(e){
  if(album.open||!$('#photo').hidden)return
  const dx=(e.clientX-innerWidth/2)/unit/camera.zoom+camera.position.x,dy=(innerHeight/2-e.clientY)/unit/camera.zoom+camera.position.y
  earGesture(e,dx,dy)
  if(toy<0)trackStroke(e,dx,dy)
  tx=Math.tanh(dx*.54);ty=Math.tanh(dy*.65)
  pointerBehavior(e,dx,dy)
}
function reset(){tx=ty=stroke=0;previousPoint=null;lastMove=strokeTime=-Infinity}
window.addEventListener('pointermove',point)
window.addEventListener('pointerdown',point)
window.addEventListener('pointerup',()=>{previousPoint=null;stroke=0})
document.documentElement.addEventListener('pointerleave',reset)
window.addEventListener('blur',reset)
window.addEventListener('resize',resize)
if(matchMedia('(pointer:coarse)').matches)$('footer span').textContent='Desliza el dedo'
if(!document.fullscreenEnabled)$('#full').hidden=true
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
// The head follows the pointer. The ears and tag settle independently.
function spring(){
  let value=0,speed=0
  return (target,dt,frequency,damping)=>{
    for(let left=dt;left>0;left-=1/120){
      const step=Math.min(left,1/120)
      speed+=((target-value)*frequency*frequency-2*damping*frequency*speed)*step
      value+=speed*step
    }
    return value
  }
}
const pendulum=spring(),nuzzle=spring(),tilt=spring()
let lastMove=-Infinity,stroke=0,strokeTime=-Infinity,strokeSide=1
let strokeStart=0,previousPoint=null,earTime=4600,sniffTime=2600,nextGlance=1250
const glance=new T.Vector2(),glanceTarget=new T.Vector2()
function trackStroke(e,dx,dy){
  const now=performance.now()
  lastMove=now
  const onHead=e.target===$('canvas')&&((dx-x*.1)/1.31)**2+((dy-1.08-y*.34)/.66)**2<1
  if(onHead&&previousPoint&&now-previousPoint.time<180){
    const step=dx-previousPoint.x
    stroke+=Math.min(.32,Math.abs(step))
    if(stroke>.78&&now-strokeStart>115){
      addPet(now)
      strokeTime=strokeStart=now;strokeSide=step>0?1:-1;stroke=0
    }
  }else {stroke=0;strokeStart=now}
  previousPoint=onHead?{x:dx,y:dy,time:now}:null
}
function animateTayra(t,dt,breath){
  const {head,chest,tag,nose,ears,wind}=current
  const idle=t-lastMove
  const pet=nuzzle(!reduced.matches&&t-strokeTime<525?1:0,dt,13,1)
  const lean=tilt(!reduced.matches&&idle>1750&&idle<4100?(x<0?-1:1):0,dt,6,.86)
  head.rotation.z+=.099*lean+.111*pet*strokeSide
  head.rotation.x-=.081*pet
  head.position.y+=pet*.064
  chest.scale.set(1+breath*.227,1-breath*.29,1+breath*.25)
  const drag=(gx-x)*.29+.022*lean
  if(t>earTime+460)earTime=t+5400+Math.random()*4900
  const flick=T.MathUtils.clamp((t-earTime)/460,0,1)
  ears.forEach((pivot,i)=>{
    const side=Math.sign(pivot.position.x)
    const twitch=!reduced.matches&&i===Math.floor(earTime)%2?.072*Math.sin(flick*Math.PI*2)*Math.sin(flick*Math.PI):0
    pivot.rotation.z=pivot.userData.swing(drag,dt,11+i*2,.52)+side*(breath*.324+twitch+.054*pet)
    pivot.rotation.x=(gy-y)*.077
  })
  wind.set((gx-x)*.056-drag*.29,(gy-y)*.035+breath*.13)
  if(reduced.matches)wind.set(0,0)
  tag.rotation.z=pendulum(.34*(gx-x)+.03*x,dt,9,.31)
  tag.rotation.y=-.12*x
  if(t>sniffTime+630)sniffTime=t+4700+Math.random()*3900
  const phase=T.MathUtils.clamp((t-sniffTime)/630,0,1)
  const sniff=reduced.matches?0:action==='Olfateando'?Math.sin(t*.017)**2:Math.sin(phase*Math.PI*2)**2*Math.sin(phase*Math.PI)
  nose.scale.set(1+.036*sniff,1-.028*sniff,1+.03*sniff)
  nose.position.y=-.71+.035*sniff
  current.whiskers.forEach((w,i)=>{
    w.rotation.z=Math.sign(w.position.x)*(.097*sniff+.33*breath+.075*current.expression.y+.025*(gx-x))*(1+i%3*.15)
  })
  brush.z+=(pet-brush.z)*(1-Math.exp(-dt*12))
  if(previousPoint){brush.x=previousPoint.x-x*.42;brush.y=previousPoint.y-y*.3}
  if(t>nextGlance){
    nextGlance=t+1250+Math.random()*2300
    glanceTarget.set((Math.random()-.5)*.084,(Math.random()-.5)*.059)
  }
  glance.lerp(glanceTarget,1-Math.exp(-dt*38))
  return pet
}

const winkLeft=spring(),winkRight=spring()
let respiration=0,focus=0,blinkLag=14
let last=0,blink=2900,judging=false
function animate(t){
  const elapsed=t-last
  const dt=Math.min(.09,elapsed/1000);last=t
  if(t<1700||elapsed>300||album.open){windowStart=frames=0}
  else tune(t)
  if(album.open){requestAnimationFrame(animate);return}
  if(celebrationDue&&!document.body.classList.contains("clean")&&$("#photo").hidden)celebrate()
  const smooth=1-Math.exp(-dt*7),fast=1-Math.exp(-dt*28)
  const [targetX,targetY]=advance(t,dt)
  x+=(targetX-x)*smooth;y+=(targetY-y)*smooth;gx+=(targetX-gx)*fast;gy+=(targetY-gy)*fast
  if(!reduced.matches){
    moveDust(x,y)
    sky.intensity=.726+.046*Math.sin(t*.00065)
  }
  const {head}=current
  const attentive=state==='Curiosa'||state==='Olfateando'||toy===1||toy===4
  focus+=((attentive&&!reduced.matches?.038:0)-focus)*(1-Math.exp(-dt*5))
  if(Math.abs(camera.zoom-1-focus)>.0001){camera.zoom=1+focus;camera.updateProjectionMatrix()}
  respiration+=dt*(state==='Dormida'?1.5:state==='Contenta'||toy===2?3.9:2.4)
  const breath=reduced.matches?0:Math.sin(respiration+.16*Math.sin(t*.00087))*.041+.006*Math.sin(respiration*2)
  head.position.set(x*.103,breath+y*.069,0)
  head.rotation.set(.069-y*.245,x*.455,-x*.091,'YXZ')

  const pet=animateTayra(t,dt,breath)
  const pose=poseModel(t,dt)
  if(t>blink+230){blink=t+2400+Math.random()*3400;blinkLag=Math.random()*36-18}
  const blinkAmount=reduced.matches?0:Math.max(0,1-Math.abs(t-blink-90)/90)
  const otherBlink=reduced.matches?0:Math.max(0,1-Math.abs(t-blink-90-blinkLag)/90)
  const dilation=toy===1||pose.wake||attentive?.105:toy===3||state==='Indignada'?-.072:pose.joy*.056
  current.pupil.value+=(dilation-current.pupil.value)*fast
  // Trigger the expression from head yaw, after the eyes have moved.
  const yaw=head.rotation.y
  const turn=Math.sign(yaw)*T.MathUtils.smoothstep(Math.abs(yaw),.105,.395)
  const sideEye=toy<0&&state==='Atenta'&&Math.abs(turn)>.85
  if(sideEye&&!judging)think('judge')
  judging=sideEye
  const wink=t<earUntil&&toy<0?earSide:0
  const left=winkLeft(wink===-1?1:0,dt,24,1)
  const right=winkRight(wink===1?1:0,dt,24,1)
  head.rotation.z+=.09*(left-right)
  for(const moveLid of current.lids)moveLid(turn,gy,Math.max(left,blinkAmount,pet,pose.closed),Math.max(pose.wake,pose.joy*.49,toy===1?.83:0),Math.max(right,otherBlink,pet,pose.closed))
  if(current.tongue){
    const smile=Math.max(toy<0?T.MathUtils.smoothstep(y,.21,.9):0,pose.smile,pose.lick)*(1-pet)*(1-pose.sleep)
    current.tongue.position.set(.36*pose.sweep,-1.247+pose.lick*.58-pose.yawn*.17,2.136+pose.lick*.92)
    current.tongue.rotation.set(.53*pose.lick,0,-.55*pose.sweep)
    current.tongue.visible=smile>.015
    current.tongue.scale.set(.93+.19*smile,.3+1.24*smile, .47+1.18*smile)
  }
  for(const brow of current.brows){
    const side=brow.userData.side
    const raised=Math.max(0,-side*turn)
    const lowered=Math.max(0,side*turn)
    brow.position.y=.637+.126*raised-.082*lowered+.091*pose.wake+.067*pose.joy+.082*pose.hide-.041*pose.sleep
    brow.rotation.z=side*(.23*lowered-.086*raised)
  }
  current.aim.set(gx*.33,.04+.219*gy)
  if(!reduced.matches)current.aim.add(glance)
  moveToy(t,dt,pose)
  renderer.render(scene,camera)
  capture(t)
  if(firstPaint){firstPaint=false;$('#loading')?.remove()}
  requestAnimationFrame(animate)
}
let firstPaint=true
setupPlay();resize();reset();chooseToy(-1);enterScene();requestAnimationFrame(animate)
