import {img, range, action} from './ui.mjs'
export default {
 html:`<section class="story center"><div><b class="logo">Velo</b><small>Historias de boda　 /　 Córdoba</small></div><h1>Para siempre.</h1><div id="album" class="between"><button>← Atrás</button><span></span><button>Más fotos →</button></div></section>
<section class="pad cols"><div><small>Diario de una boda</small><h2>Los instantes que queréis guardar.</h2><p>Desliza la hora de despedida para ver qué momentos cubrimos. Empezamos con los preparativos a las doce.</p>${range('end','Hasta las',15,24,21)}<p id="moments"></p>${action('')}</div>${img('couple','Mesa del banquete')}</section>
<div class="wrap space"><article id="carta"><i>Para los dos,</i><p>Os entregaré una galería privada con todas las fotografías en alta resolución y una selección más ligera para compartir con los invitados.</p><p>Si os apetece conocernos antes de la boda, podemos salir a pasear con la cámara al atardecer la semana anterior. La sesión de pareja cuesta 250 €.</p><i>Velo</i></article></div>`,
 css:`#carta{margin:auto;max-width:650px;font:20px/1.7 Fraunces}#carta i{display:block;font-size:32px;margin-block:20px}#carta i:last-child{text-align:right}
body{--display:Fraunces;--weight:500;--paper:#fcf5eb;--ink:#48352d}.story{min-height:90svh;display:flex;flex-direction:column;justify-content:space-between;padding:32px 5%;color:white;background:linear-gradient(#21100855,#21100844,#21100899),var(--bg) center/cover;transition:background-image .6s}.logo{display:block;font-style:italic;font-size:48px}h1{font-size:13vw;font-style:italic}#album{font-size:15px}.cols img{height:70vh;border-radius:48% 48% 0 0}label,.cta{margin-top:30px}@media(max-width:800px){.story{min-height:77svh}#album{font-size:13px}.cols img{height:42vh}}`,
 init(){
carousel('album',['ring','couple','wedding'],(pic,i)=>{
 $('.story').style.setProperty('--bg','url('+picture(pic)+')')
 $('#album span').textContent=['01 · El sí','02 · La mesa','03 · El baile'][i]
})
watch(()=>{
 const h=value('end')
 $('#moments').textContent=['Preparativos','Ceremonia','Cóctel','Banquete','Primer baile','Fiesta'].filter((_,i)=>[12,14,16,18,21,23][i]<=h).join(' · ')
 $('#save').textContent='Planificar '+(h-12)+' h · '+eur(Math.round(650+(h-15)*800/9))
})
save('Cronograma de boda',()=>'12:00 – '+value('end')+':00\n'+$('#moments').textContent+'\n'+$('#save').textContent)
 }
}
