import {img, choices, range, action} from './ui.mjs'
export default {
 html:`<header class="between"><strong class="logo">▥ Forma</strong><small>Carpintería · Vitoria</small><a href="#ejemplos">Ejemplos</a><a href="#material">Maderas</a><a href="#taller">El taller ↘</a></header>
<div id="studio"><section class="canvas"><div class="between"><span>F—01 / Sistema modular</span><span id="measure"></span></div><div id="drawing"></div><div class="between"><span>Alzado frontal</span><b id="finish"></b></div></section>
<section class="controls stack"><h1>Tu estantería.</h1><p>Define el hueco, reparte los estantes y prueba la madera.</p>${range('wide','Ancho · cm',80,240,180,10)}${range('high','Altura · cm',80,220,150,10)}${range('shelves','Baldas interiores',1,6,3)}${choices('wood','Roble|Nogal|Fresno')}<div class="between"><strong id="price"></strong>${action('Guardar diseño')}<button id="plan">Descargar plano SVG ↓</button></div></section></div>
<section class="pad cols" id="taller">${img('saw','Trabajo en el taller')}<div><small>De la pantalla al taller</small><h2>Hecha para tu pared.</h2><p>Del tablero al mueble pasan cuatro semanas. Vamos a casa para tomar las cotas definitivas y dejamos una muestra de madera para que la veas con tu propia luz.</p><p>El precio del plano cubre el corte, el lijado y el acabado al aceite. Valoramos aparte el transporte y el montaje.</p><a href="#galga">Comprueba el hueco antes de la visita ↓</a></div></section>
${img('shelf','Composición mural de madera','wide')}`,
 css:`#taller a{display:inline-block;margin-top:2em;border-bottom:1px solid;text-decoration:none;padding-bottom:6px}#taller p{font-weight:400}
body{--display:Fraunces;--weight:500;--radius:0}header{padding:24px 4%;border-bottom:1px solid #fff4}#studio{display:grid;grid-template-columns:58% 42%}.canvas{background-color:#f1eee5;background-image:radial-gradient(#9d998e77 .9px,transparent 1px);background-size:16px 16px;color:#444837;padding:4vw;display:grid;grid-template-rows:auto 1fr auto;font:14px monospace;min-height:77vh}
#drawing{margin:auto;display:grid;gap:8px;padding:10px;background:repeating-linear-gradient(3deg,#0001,transparent 3px),var(--oak);box-shadow:8px 10px 0 #0002,16px 24px 24px #0002;transition:width .4s,height .4s}
#drawing i{background:linear-gradient(125deg,#0003,transparent 55%),#f1ebde;box-shadow:inset 4px 6px 6px #0003}
.controls{padding:5vw;background:#283126}h1{font-size:clamp(40px,5vw,92px)}.controls strong{font-size:28px}.cta{background:var(--accent);color:#231908}.wide{height:50vh}#taller img{height:55vh}
@media(max-width:800px){#studio{grid-template-columns:1fr}.canvas{min-height:0;height:min(76vw,38svh);position:sticky;top:0;z-index:2;padding:16px;font-size:12px}.controls{padding:32px 6%}header small{display:none}header a{font-size:14px}header{gap:10px}header .logo{width:100%}#drawing{padding:6px;gap:5px}}`,
 init(){
watch(()=>{
 const w=value('wide'),h=value('high'),n=value('shelves'),wood=index('wood'),cols=Math.ceil(w/85)
 const drawing=$('#drawing')
 drawing.style.width=w/2.5+'%'
 drawing.style.height=h/2.35+'%'
 drawing.style.setProperty('--oak',['#b88650','#704228','#d4b992'][wood])
 drawing.style.gridTemplateColumns='repeat('+cols+',1fr)'
 drawing.innerHTML='<i></i>'.repeat((n+1)*cols)
 $('#finish').textContent=selected('wood')+' · '+cols+' módulos'
 $('#measure').textContent=w+' × '+h+' cm'
 $('#price').textContent=eur(Math.round(((n+2)*w+(cols+1)*h)*[.34,.53,.29][wood]+90))
})
$('#plan').onclick=()=>{
 const w=value('wide'),h=value('high'),rows=value('shelves')+1,cols=Math.ceil(w/85)
 let drawing=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -25 ${w+40} ${h+55}" width="${(w+40)*4}" height="${(h+55)*4}"><rect width="${w}" height="${h}" fill="${$('#drawing').style.getPropertyValue('--oak')}"/>`
 for(let x=0;x<cols;x++)for(let y=0;y<rows;y++){
  drawing+=`<rect x="${x*w/cols+1.5}" y="${y*h/rows+1.5}" width="${w/cols-3}" height="${h/rows-3}" fill="#f1ebde"/>`
 }
 download('forma.svg',drawing+`<g font-size="5" font-family="sans-serif"><text y="-8">Forma / ${w} × ${h} cm</text><text y="${h+12}">${selected('wood')} · ${cols} módulos · ${rows-1} baldas</text></g></svg>`)
}
save('Plano F—01',()=>$('#measure').textContent+' · '+$('#finish').textContent+'\n'+value('shelves')+' baldas interiores por módulo\nEstimación '+$('#price').textContent)
 }
}
