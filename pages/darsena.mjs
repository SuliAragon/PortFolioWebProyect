import {img, choices, action, photo} from './ui.mjs'
export default {
 html:`<header class="between"><a href="#carta">Menús</a><a href="#bodega">Bodega</a><span>Vigo　 /　 Ría de Vigo</span><a href="#celebrar">Grupos</a><a href="#mesa">Reservar mesa</a></header>
${photo('sea','<h1>Dársena</h1><p>Cocina atlántica</p>')}
<div class="pad cols" id="carta">${img('restaurant','Mesa del restaurante')}<article class="center"><small>De la lonja</small><h2>Hoy comemos</h2>${choices('menu','Mediodía|Lonja|Degustación')}<ol></ol><h3></h3></article></div>
<form id="mesa" class="pad"><h2>Una mesa junto al mar</h2><div class="row"><input aria-label="Fecha" id="date" type="date" required>${choices('time','13:30|15:00|21:00')}</div><label style="margin:22px 0">Mesa para <select id="people">${Array.from({length:10},(_,i)=>`<option value="${i+1}" ${i===1?'selected':''}>${i+1} ${i?'personas':'persona'}</option>`).join('')}</select></label>${action('')}</form>`,
 css:`body{--display:Fraunces;--weight:500;--radius:0}header{padding:18px 5%;font-size:15px}.cover{text-align:center;background:linear-gradient(#11384644,#11384644),var(--image) center/cover;padding:17vh 0}.cover p{margin:auto;text-transform:uppercase;letter-spacing:.25em}h1{font-size:18vw;font-style:italic}#carta img{height:65vh;border-radius:48% 48% 0 0}.choices{justify-content:center;margin-block:20px}ol{list-style:none;padding:0;line-height:2.2}li+li:before{content:'·';display:block;line-height:1}form{background:var(--ink);color:var(--paper);--button:#112d36;--text:white}form label{margin-block:28px;max-width:620px}@media(max-width:800px){header span{display:none}#carta img{height:32svh}.choices button{font-size:13px}}`,
 init(){
calendar('date',[1])
watch(()=>{
 const i=index('menu'),price=[29,46,69][i]
 $('ol').innerHTML=[['Tomates de la huerta','Merluza y patata nueva','Flan de nata'],['Mejillones en escabeche','Rodaballo a la brasa','Limón y aceite'],['Ostra de la ría','Caldo de mar','Arroz de pulpo','Lubina salvaje','Tarta de Santiago']][i].map(x=>'<li>'+x+'</li>').join('')
 $('h3').textContent=eur(price)+' por persona'
 $('#save').textContent='Revisar mesa · '+eur(price*value('people'))
 $('#time button:last-child').hidden=i===0
 if(!i&&index('time')===2)$('#time button').click()
})
$('form').onsubmit=e=>{e.preventDefault();finish('Mesa en Dársena',$('#date').value+' · '+selected('time')+' · '+value('people')+' personas\n'+selected('menu')+' · '+$('#save').textContent)}
 }
}
