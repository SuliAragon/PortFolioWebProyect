// All six props share the portrait lighting and the same orthographic camera.
function makeToys(T,scene,renderer,camera){
  const sphere=new T.SphereGeometry(1,32,24)
  const names=['Pelota','Premio','Correa','Champú','Peluche','Cámara']
  const items=names.map(name=>{
    const g=new T.Group();g.name=name;g.visible=false;scene.add(g);return g
  })
  let g
  function shape(geo,color,x,y,z,rough=.53){
    const part=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:rough}))
    part.position.set(x,y,z);g.add(part);return part
  }
  function ball(c,x,y,z,w,h=w,d=w){
    const p=shape(sphere,c,x,y,z);p.scale.set(w,h,d);return p
  }
  function box(c,x,y,z,w,h,d){
    const geo=sphere.clone(),a=geo.attributes.position
    for(let i=0;i<a.array.length;i++)a.array[i]=Math.sign(a.array[i])*Math.abs(a.array[i])**.34
    geo.computeVertexNormals()
    const p=shape(geo,c,x,y,z);p.scale.set(w,h,d);return p
  }
  function pipe(c,r,points){
    const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
    return shape(new T.TubeGeometry(path,48,r,10),c,0,0,0)
  }
  const ivory=0xfff5dc,grey=0x202638,gold=0xf5a435
  g=items[0]
  ball(0xc0df24,0,0,0,.68)
  for(const s of [-1,1]){
    const pts=[]
    for(let i=0;i<=40;i++){
      const a=i*Math.PI/20,x=s*(.38+.175*Math.cos(2*a)),r=Math.sqrt(.68**2-x*x)
      pts.push([x,r*Math.sin(a),r*Math.cos(a)])
    }
    pipe(ivory,.032,pts)
  }
  g=items[1]
  box(0xc87833,0,0,0,.59,.19,.102)
  for(const s of [-1,1]){
    for(const k of [-1,1])ball(0xcc8138,s*.526,k*.143,0,.212,.211,.119)
    ball(0x754321,s*.196,0,.102,.035,.035,.01)
  }
  ball(0x854718,0,-.037,.101,.062,.047,.01)
  for(const i of [-1,0,1])ball(0x854718,.074*i,.064-.022*Math.abs(i),.103,.023,.026,.008)
  g.rotation.z=.45
  g=items[2]
  pipe(0xe63c26,.083,[[0,-.2,0],[-.356,.391,0],[-.216,.681,0],[.041,.682,0],[.202,.434,.07],[0,-.2,.09]])
  box(0x8e2115,0,-.171,.075,.144,.143,.105)
  ball(gold,0,-.171,.186,.05,.05,.02)
  pipe(gold,.05,[[0,-.29,.04],[0,-.52,.04],[.06,-.73,.04],[.234,-.679,.04],[.208,-.468,.04],[.07,-.397,.04]])
  g.rotation.z=-.42
  g=items[3]
  box(0x32b2b7,0,-.098,0,.412,.554,.298)
  box(ivory,0,-.114,.237,.35,.245,.085)
  box(0xff8653,0,.52,0,.196,.118,.165)
  box(grey,0,.67,0,.065,.09,.07)
  box(0xff8653,.09,.783,0,.263,.052,.098)
  for(const [x,y,r] of [[-.121,-.156,.098],[.045,-.096,.08],[.14,.015,.05]])ball(0x45bbcf,x,y,.326,r,r,.025)
  g.rotation.z=.17
  g=items[4]
  const tan=0xb86932
  ball(tan,0,-.27,0,.36,.392,.29)
  ball(ivory,0,-.28,.236,.182,.241,.084)
  for(const s of [-1,1]){
    ball(tan,.342*s,.551,0,.178)
    ball(0xe2936d,.342*s,.563,.099,.111)
    ball(tan,.379*s,-.171,0,.155,.249,.163).rotation.z=s*.87
    ball(tan,.274*s,-.563,.129,.19)
    ball(ivory,.274*s,-.563,.292,.112,.12,.044)
  }
  ball(tan,0,.278,.046,.45,.385,.354)
  ball(ivory,0,.19,.36,.203,.142,.094)
  ball(grey,0,.224,.458,.077,.05,.029)
  for(const s of [-1,1]){
    ball(grey,.18*s,.341,.374,.049)
    ball(ivory,.18*s-.012,.36,.414,.013)
    ball(0xbe263e,.089*s,-.073,.339,.115,.076,.064)
  }
  g=items[5]
  box(0x374051,0,0,0,.734,.461,.263)
  box(0xc4d2df,0,.298,0,.736,.153,.275)
  box(grey,0,.461,0,.26,.115,.176)
  box(0xf6493d,.485,.478,0,.112,.052,.105)
  for(const [c,z,r] of [[0xabbccc,.285,.363],[grey,.36,.315],[0x0b1626,.415,.245],[0x205379,.478,.172]]){
    shape(new T.CylinderGeometry(r,r,.098,48),c,0,-.036,z,.22).rotation.x=Math.PI/2
  }
  ball(ivory,-.056,.047,.528,.042)
  box(ivory,-.481,.277,.277,.104,.065,.023)
  const tray=document.querySelector('#toys')
  frame(1.94,0,0,1)
  items.forEach((toy,i)=>{
    toy.visible=true;renderer.render(scene,camera);toy.visible=false
    const button=document.createElement('button'),img=new Image()
    img.src=renderer.domElement.toDataURL();img.alt='';button.append(img,names[i])
    button.onclick=()=>chooseToy(i);tray.append(button)
    toy.userData.angle=toy.rotation.z
  })
  return items
}
