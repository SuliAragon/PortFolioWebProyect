import {img, choices, action} from './ui.mjs'
export default {
 html:`<div class="pad center"><small>✿ Peluquería canina · Málaga</small><h1>Trufa!</h1><div class="portraits">${img('dog','Perro de pelo corto')}${img('pet','Perro de pelo largo')}</div><a class="cta" href="#match">¿Qué necesita mi perro? ↓</a></div>
<section id="match" class="wrap"><h2>Conozcámonos.</h2><div class="cols"><div class="stack"><label>¿Cómo se llama? <input maxlength="24" placeholder="Trufa"></label>${choices('weight','Hasta 10 kg|10 a 25 kg|Más de 25 kg')}${choices('coat','Pelo corto|Pelo largo|Doble manto')}</div><article><small>Rutina recomendada</small><h3></h3><p></p>${action('Crear pasaporte')}</article></div></section>
<div class="pad"><div id="miedo"><h2>¿Le asusta el secador?</h2><p>«A Nala le tranquiliza tener su manta cerca. El aire fuerte le da miedo».</p><p>Así de sencillo puedes contarnos lo que necesita. Reservaremos un turno tranquilo con pausas y secado progresivo. Trae su correa habitual, su premio favorito y el champú que use en casa si es especial.</p></div></div>`,
 css:`#miedo p:first-of-type{background:white;border-radius:25px 25px 25px 0;padding:22px;margin:26px 8% 26px 0;font-size:1.2em}#miedo p+p{margin-left:auto;background:#ffeaaa;padding:22px;border-radius:25px 25px 0 25px}
body{--display:'DM Sans';--weight:800}h1{font-size:19vw;letter-spacing:-.1em;line-height:.88}.portraits{display:flex;justify-content:center;gap:12px;padding-bottom:22px}.portraits img{width:min(28vw,360px);height:36vh;border-radius:50% 50% 42% 42%;transform:rotate(-8deg);border:8px solid white}.portraits img+img{transform:rotate(8deg);margin-left:-4vw}#match{background:white;border-radius:36px;padding:5vw}article{padding:26px;background:#ffe69a;border-radius:24px;overflow-wrap:anywhere}input{width:100%;margin-top:12px}article button{margin-top:24px}@media(max-width:800px){.portraits img{width:46%;height:32svh}h1{font-size:27vw}#match{padding:28px 20px}}`,
 init(){
watch(()=>{
 const i=index('coat'),price=[22,39,30][i]+[0,12,24][index('weight')]
 $('h3').textContent=($('input').value||'Trufa')+' · '+['Baño','Baño y corte','Deslanado'][i]
 $('article p').textContent=['Baño suave y secado.','Desenredado, lavado y repaso a tijera.','Retirada del pelo suelto, baño y cepillado.'][i]+' Desde '+eur(price)
})
save('Ficha canina',()=>$('h3').textContent+'\n'+selected('weight')+' · '+selected('coat')+'\n'+$('article p').textContent)
 }
}
