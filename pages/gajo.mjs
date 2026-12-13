import {img, range, action, photo} from './ui.mjs'
export default {
 html:`<aside style="background:#12412c;color:#fff4af;padding:12px 5%;font-weight:700">Castellón　·　Del huerto al puesto del mercado</aside>
<section class="cols"><div class="pad"><h1>Gajo!</h1><p>Cítricos por kilos. Monta tu caja directamente del huerto.</p><a href="#caja">Empezar ↓</a></div>${img('fruit','Naranjas recién recogidas')}</section>
<div class="pad cols" id="caja"><div class="stack"><h2>Llena tu caja</h2>${range('orange','Naranja de mesa · 2,50 €/kg',0,5,2)}${range('mandarin','Mandarina · 3 €/kg',0,5,1)}${range('lemon','Limón · 2 €/kg',0,5,0)}${action('')}</div><div><div id="crate"></div><p></p></div></div>
${photo('market','<div class="pad"><h2>Puesto 17</h2><p>De lunes a sábado, de 7 a 15 h. Trae la caja de la semana pasada y le damos otra vuelta.</p></div>')}`,
 css:`body{--display:'DM Sans';--weight:800}.cols{gap:0}h1{font-size:16vw;letter-spacing:-.1em}img{height:68vh;border-bottom-left-radius:50%}section p{font-size:24px;margin-block:24px}#caja{background:#ffbc46;gap:6vw}#crate{background:#9e5923;border:15px ridge #ce8544;box-shadow:6px 12px 0 #673713;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(3,1fr);aspect-ratio:5/3;margin-bottom:32px}#crate i{border-radius:50%;background:radial-gradient(circle at 30% 25%,#fff5,transparent 30%),var(--fruit);box-shadow:inset -6px -9px 10px #0002;animation:enter .3s}#crate i:nth-child(even){transform:rotate(25deg)}@media(max-width:800px){h1{font-size:28vw}img{height:37vh}}`,
 init(){
watch(()=>{
 const weights=['orange','mandarin','lemon'].map(value)
 const kg=weights.reduce((a,b)=>a+b)
 $('#crate').innerHTML=weights.map((n,i)=>('<i style="--fruit:'+['#ff8616','#ff5711','#ffe55c'][i]+'"></i>').repeat(n)).join('')
 $('#caja p').textContent=kg+' kg de fruta · '+(15-kg)+' kg libres'
 $('#save').disabled=!kg
 $('#save').textContent='Etiquetar caja · '+eur(weights[0]*2.5+weights[1]*3+weights[2]*2)
})
save('Caja del mercado',()=>all('label').map(el=>el.firstChild.textContent+' × '+el.querySelector('input').value).join('\n')+'\n'+$('#save').textContent)
 }
}
