import {choices, range, action} from './ui.mjs'
export default {
 html:`<nav><b class="logo">✳ Pixelwave</b><a href="#packs">Tienda ↓</a><a href="#colorlab">Color Lab</a><a href="#license">Licencia</a></nav>
<section class="cols wrap"><div class="stack"><small>Generador SVG / 01</small><h1>Hazlo<br>tuyo.</h1><p>Gira las curvas, elige la tinta y descarga un gráfico vectorial para tu próximo proyecto.</p>${range('twist','Giro',1,12,5)}${choices('tint','Lima|Rosa|Hielo')}${action('Descargar SVG gratis ↓','export')}</div><svg id="print" viewBox="-200 -200 400 400" xmlns="http://www.w3.org/2000/svg"></svg></section>
<div style="background:#dcff4f;color:#15132c;font:16px monospace;padding:1.2em 6%">~/recursos/　 <b>*.svg　 *.css</b>　 Archivos editables</div>
<section class="pad" id="packs"><h2>Biblioteca digital</h2><div class="three">${['Fondos · 12 €','Iconos · 18 €','Paletas · 9 €'].map((x,i)=>`<button aria-pressed="false"><span>${['▧','✳','◒'][i]}</span>${x}　＋</button>`).join('')}</div><div class="between"><strong id="sum"></strong>${action('Ver selección')}</div></section>
<div class="wrap space" id="license"><div id="readme"><code>LICENSE.md</code><h3>Uso comercial incluido</h3><p>Modifica los SVG en tu editor vectorial e integra las variables CSS en el código de tu cliente. La licencia cubre el producto terminado y excluye la reventa de archivos sueltos.</p></div><a href="../paleta.css" download>Probar una paleta CSS ↓</a></div>`,
 css:`#readme{border:1px solid;padding:5%;font-family:monospace}#readme code{background:#dcff4f;color:black;padding:5px}
body{--button:#dcff4f;--text:#191664}.cols{padding-block:5vw}h1{line-height:.81;font-size:clamp(82px,11vw,200px)}.strip{color:blue}#packs{background:#121220}#packs .three button{padding:2em;border:1px solid #888;border-radius:20px}#packs span{display:block;font-size:9vw;line-height:1.6}#packs [aria-pressed=true]{background:var(--button);color:var(--text)}#packs .between{margin-top:36px}svg{animation:spin 34s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}@media(max-width:800px){.cols{position:relative;padding-block:55px}svg{position:absolute;width:43%;right:0;top:88px}.stack p{margin-top:22px}h1{font-size:16vw;min-height:36vw}}`,
 init(){
watch(()=>{
 const color=['#dcff4f','#ffabe1','#abfaff'][index('tint')]
 $('#print').innerHTML=Array.from({length:48},(_,i)=>'<ellipse rx="128" ry="66" cx="46" stroke="'+color+'" stroke-width="2" fill="none" transform="rotate('+i*value('twist')+')"/>').join('')
})
$('#export').onclick=()=>download('pixelwave.svg',$('#print').outerHTML)
const packs=all('#packs .three button')
function total(){
 $('#sum').textContent=eur(packs.reduce((t,b,i)=>t+(b.ariaPressed==='true'?[12,18,9][i]:0),0))
 $('#save').disabled=!packs.some(b=>b.ariaPressed==='true')
}
packs.forEach(b=>b.onclick=()=>{b.ariaPressed=String(b.ariaPressed!=='true');total()})
total()
save('Licencia comercial',()=>packs.filter(b=>b.ariaPressed==='true').map(b=>b.textContent.slice(1,-2)).join('\n')+'\n'+$('#sum').textContent)
 }
}
