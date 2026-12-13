import {img, choices, action} from './ui.mjs'
export default {
 html:`<header class="center"><h1>✿ Lirio</h1><small>Flores de temporada · Valencia</small></header>
<section class="wrap cols"><figure>${img('pink','Ramo de flores')}<figcaption></figcaption></figure><div class="stack"><h2>¿A quién<br>quieres alegrar?</h2>${choices('occasion','Cumpleaños|Aniversario|Porque sí')}<label>Tu dedicatoria <input maxlength="90" placeholder="Escribe algo bonito…"></label>${choices('size','Petit · 28 €|Grande · 45 €')}${action('Preparar regalo')}</div></section>
<div class="pad center"><h2>Una semana en flor</h2><p>Recorta los tallos en diagonal, cambia el agua cada dos días y mantén el ramo lejos del sol directo.</p></div>`,
 css:`body{--display:Fraunces;--weight:500}header{padding:24px}h1{font-size:clamp(44px,6vw,120px)}figure{position:relative}img{border-radius:50% 50% 14px 14px;height:65svh}figcaption{position:absolute;bottom:10%;left:10%;background:#fffaf0;width:80%;padding:22px;font:italic 24px Fraunces;transform:rotate(-6deg);max-height:85%;overflow:auto;overflow-wrap:anywhere;box-shadow:2px 6px 12px #0002}input{width:100%;margin-top:8px}.pad{margin-top:5vw;background:#ffe8a5}@media(max-width:800px){img{height:40svh}h2{font-size:32px;margin:0}}`,
 init(){
watch(()=>{
 const i=index('occasion')
 $('img').src=picture(['pink','violet','flowers'][i])
 $('figcaption').textContent=$('input').value||['¡Feliz vuelta al sol!','Por otro año juntos','Hoy me acordé de ti'][i]
})
save('Regalo floral',()=>selected('occasion')+' · '+selected('size')+'\n'+$('figcaption').textContent)
 }
}
