// Stable ids keep older collections readable as new reactions are added.
const collection=[
  ['pet','Humano favorito','Acaríciame la frente.','Las caricias me ponen mimosa.'],
  ['nose','¡Achís!','¿Te atreves a tocar mi nariz?','Un toque y estornudo.'],
  ['circle','Qué curioso','Dibuja un círculo a mi alrededor.','Inclino la cabeza para seguir tus vueltas.'],
  ['fast','¡Qué mareo!','Mueve el puntero rápido de lado a lado.','Me indigno y dejo de seguirte un rato.'],
  ['sleep','Dulces sueños','Dame medio minuto de tranquilidad.','Bostezo y me quedo dormida.'],
  ['wake','¡Ya estoy!','Muévete cuando esté dormida.','Me despierto de un sobresalto.'],
  ['ball','¡A por ella!','Mueve la pelota.','Sigo la pelota con entusiasmo.'],
  ['treat','¡Ñam!','Acerca el premio a mi boca.','Me relamo y me lo como.'],
  ['walk','De paseo','Enséñame la correa.','Doy saltitos de alegría.'],
  ['bath','¡Baño no!','Saca el champú.','Agacho las orejas y me escondo.'],
  ['bear','¡Lo tengo!','Acércame el peluche al hocico.','Atrapo el peluche con la boca.'],
  ['photo','De portada','Elige la cámara y hazme una foto.','Poso para tu retrato.']
]
const secrets=[
  ['bark','¡Guau!',null,'Tres toques en la nariz y ladro.'],
  ['nap','Una siesta contigo',null,'Me duermo con caricias largas.'],
  ['jump','En el aire',null,'Salto al agitar la pelota.'],
  ['sniff','Detective',null,'Olfateo el puntero quieto sobre mi nariz.'],
  ['hello','¡Has vuelto!',null,'Me alegro cuando vuelves a la ventana.']
]
const album=document.getElementById('album'),storageKey='mimo.tayra.discoveries.v1'
const foundIds=new Set()
let canSave=true,noticeTimer,thoughtTimer,lastThought=-Infinity
const thoughts={judge:'Te estoy juzgando.',Relamiéndose:'¿Eso que tienes es comida?',Dormida:'Cinco minutitos más…',Escondida:'Como sea para bañarme, me voy.',Mimosa:'Humano, continúa.','¡De paseo!':'¿Has dicho parque?'}
const thoughtTimes=new Map()
function think(key){
  const t=performance.now()
  if(!thoughts[key]||album.open||t-lastThought<3800||t-(thoughtTimes.get(key)??-Infinity)<18000||document.body.matches('.clean,.tray-open'))return
  lastThought=t;thoughtTimes.set(key,t)
  const el=$('#thought')
  el.textContent=thoughts[key];el.hidden=false
  clearTimeout(thoughtTimer)
  thoughtTimer=setTimeout(()=>el.hidden=true,3200)
}
function paintBook(){
  const count=entries=>entries.filter(([id])=>foundIds.has(id)).length
  const score=count(collection),bonus=count(secrets)
  $('#miniScore').textContent=score+'/'+collection.length
  $('#score').textContent=score+' de '+collection.length
  $('#progress').max=collection.length;$('#progress').value=score
  $('#secretCount').textContent=bonus+' de '+secrets.length
  $('#storageNotice').hidden=canSave
  for(const [list,items] of [['regular',collection],['bonus',secrets]]){
    const ul=$('#'+list)
    ul.replaceChildren()
    items.forEach(([id,title,hint,detail],i)=>{
      const done=foundIds.has(id),li=document.createElement('li')
      li.classList.toggle('earned',done)
      const badge=document.createElement('b'),copy=document.createElement('div'),label=document.createElement('strong')
      badge.textContent=done?'✓':hint?String(i+1).padStart(2,'0'):'?'
      label.textContent=done?title:hint?'Pista':'Secreto oculto'
      copy.append(label,done?detail:hint||'')
      li.append(badge,copy);ul.append(li)
    })
  }
}
function discover(id){
  if(foundIds.has(id)||album.open)return
  const entry=collection.find(a=>a[0]===id)||secrets.find(a=>a[0]===id)
  if(!entry)return
  foundIds.add(id)
  if(canSave)try{localStorage.setItem(storageKey,JSON.stringify([...foundIds]))}catch{canSave=false}
  paintBook()
  const notice=$('#found')
  notice.textContent=(entry[2]?'★  ':'★  Secreto · ')+entry[1]
  notice.hidden=false
  clearTimeout(noticeTimer)
  noticeTimer=setTimeout(()=>notice.hidden=true,2300)
}
function setupBook(){
  try{
    const saved=JSON.parse(localStorage.getItem(storageKey)||'[]')
    if(Array.isArray(saved))for(const id of saved)if(typeof id==='string')foundIds.add(id)
    localStorage.setItem(storageKey,JSON.stringify([...foundIds]))
  }catch{canSave=false}
  paintBook()
  $('#book').onclick=()=>{
    openTray(false);$('#found').hidden=$('#thought').hidden=true
    album.showModal();$('.pages').scrollTop=0
  }
  $('#closeBook').onclick=()=>album.close()
  album.onclose=()=>{lastInput=nowMs();oldPoint=null;reset()}
  album.onclick=e=>{if(e.target===album)album.close()}
}
