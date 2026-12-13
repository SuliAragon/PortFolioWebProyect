// Los controles del escaparate y los de las guías tienen estados independientes.
const all=q=>Array.from(document.querySelectorAll(q)).filter(el=>!el.closest('.chapter'))
const $=q=>all(q)[0]
const eur=n=>n.toLocaleString('es-ES',{style:'currency',currency:'EUR'})
const value=id=>Number($('#'+id).value)
const selected=id=>$('#'+id+' [aria-pressed=true]').textContent
const index=id=>all('#'+id+' button').findIndex(b=>b.ariaPressed==='true')
const picture=name=>'../img/'+name+'.jpg'
function watch(fn){
  document.addEventListener('input',e=>{if(!e.target.closest('.chapter'))fn()})
  document.addEventListener('choice',fn)
  fn()
}
all('.choices').forEach(group=>{
  const buttons=[...group.children]
  buttons.forEach(button=>button.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',b===button))
    document.dispatchEvent(new Event('choice'))
  })
})
all('input[type=range]').forEach(input=>input.oninput=()=>{
  $('output[for="'+input.id+'"]').value=input.value
})
function download(name,text){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
 a.download=name
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
// Cada negocio decide cómo terminar su propio recorrido.
let finish

const el=q=>document.querySelector(q)
const els=q=>Array.from(document.querySelectorAll(q))
function reveal(node){
 node.hidden=false
 node.scrollIntoView({block:'center'})
}
els('[data-load]').forEach(button=>button.onclick=()=>{
 for(const [id,val] of Object.entries(JSON.parse(button.dataset.load))){
  const input=document.getElementById(id)
  if(input.tagName==='INPUT'){
   input.value=val
   input.dispatchEvent(new Event('input',{bubbles:true}))
  }else input.querySelectorAll('button')[val].click()
 }
 document.getElementById(button.dataset.target).scrollIntoView({block:'center'})
})
function save(title,summary){
 $('#save').onclick=()=>finish(title,summary())
}
function carousel(id,items,paint){
 let i=0
 all('#'+id+' button').forEach((btn,j)=>btn.onclick=()=>{
   i=(i+(j?1:-1)+items.length)%items.length
   paint(items[i],i)
 })
 paint(items[i],i)
}
function calendar(id,closed=[]){
 const el=$('#'+id)
 const now=new Date()
 el.min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
 el.oninput=()=>el.setCustomValidity(closed.includes(new Date(el.value+'T12:00').getDay())?'Cerrado ese día. Elige otra fecha.':'')
}
function pop(id){$('#'+id).showModal()}
