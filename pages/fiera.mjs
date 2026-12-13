import {choices, photo, strip} from './ui.mjs'
export default {
 html:`${photo('gym',`<nav><b class="logo">/// FIERA</b><a href="#agenda">Horario</a><a href="#reloj">Intervalos</a><a href="#plans">Abonos</a></nav><div class="pad"><h1>Entrena<br>fuerte.</h1><p>A Coruña　 /　 06:00 – 23:00</p></div>`)}
${strip('FUERZA　 +　 MOVILIDAD　 +　 CARDIO')}
<section class="pad" id="agenda"><h2>Clases de la semana</h2>${choices('day','Lun|Mar|Mié|Jue|Vie|Sáb|Dom')}<div id="slots"></div></section>
<div class="pad three" id="plans">${['Sala libre','Grupos','Personal'].map((x,i)=>`<article><h3>${x}</h3><p>${['Acceso diario a máquinas y peso libre.','Sala y clases dirigidas sin límite.','Cuatro sesiones individuales y acceso libre.'][i]}</p><button class="cta">Elegir · ${[32,49,145][i]} €/mes</button></article>`).join('')}</div>`,
 css:`body{--display:'Barlow Condensed';--radius:0;--button:#eeff00;--text:black}h1,h2,.logo{text-transform:uppercase;font-style:italic}h1{color:var(--accent);font-size:15vw;line-height:.8;transform:skewY(-5deg);margin-bottom:70px}.cover p{font-weight:bold}.strip{color:#141414}#slots{margin-top:38px}#slots button{text-align:left;padding:22px 0;border-top:1px solid #fff4;width:100%}#slots b{font:800 28px 'Barlow Condensed';color:var(--accent)}#plans{background:#2b2b26}article p{margin-block:22px}`,
 init(){
watch(()=>{
 const day=index('day')
 $('#slots').replaceChildren()
 ;(day>4?['10:00','12:00']:['08:00','14:00','18:30','20:00']).forEach((time,i)=>{
 const b=document.createElement('button'),name=['Fuerza','Movilidad','HIIT','Gimnasia'][ (day+i)%4 ]
 b.className='between';b.innerHTML='<b>'+time+'</b>'+name+' · 45 min<span>Añadir +</span>'
 b.onclick=()=>finish('Pase de prueba',selected('day')+' '+time+' · '+name+'\nLlega 10 minutos antes con toalla y agua.')
 $('#slots').append(b)
 })
})
all('article button').forEach(b=>b.onclick=()=>finish('Abono mensual',b.closest('article').innerText))
 }
}
