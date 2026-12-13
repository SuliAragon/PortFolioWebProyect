import {img, choices, action} from './ui.mjs'
export default {
 html:`<header class="between"><b class="logo">o—o　ojo</b><a href="#medidas">Medidas</a><a href="#fit">Encuentra tu montura ↓</a></header>
<div id="window"><h1>Otra mirada</h1>${img('glasses','Montura de acetato')}<div id="zoom"></div></div>
<section class="pad" id="fit"><small>Probador de siluetas</small><div class="cols"><div><h2>¿Qué forma te gusta?</h2>${choices('shape','Redonda|Rectangular|Ovalada')}<br>${choices('color','Carey|Azul|Oliva')}</div><article class="center"><div id="frame"><i></i><i></i></div><h3></h3>${action('Guardar para probar')}</article></div></section>
<p class="wrap space">Prueba la montura en Bilbao de lunes a sábado. Trae tus gafas actuales para comparar el ancho del puente y la longitud de las varillas. Los precios corresponden a la montura sin graduación.</p>`,
 css:`body{--paper:#f5f1ed}header{padding:2vw 5%}#window{position:relative;overflow:hidden;text-align:center}h1{position:absolute;top:3%;width:100%;font-size:11vw;z-index:1;pointer-events:none}#window img{height:74svh;mix-blend-mode:multiply;object-fit:contain;cursor:zoom-in}#zoom{display:none;position:absolute;width:180px;height:180px;pointer-events:none;border:4px solid;border-radius:50%;background:url(../img/glasses.jpg);transform:translate(-50%,-50%)}#fit{background:#e2e4ff}#frame{margin:auto;display:flex;align-items:center;justify-content:center;gap:6%;position:relative}#frame:before{content:'';width:11%;border-top:6px solid var(--tone);position:absolute}i{width:36%;aspect-ratio:1.35;border:9px solid var(--tone);border-radius:var(--curve);transition:.4s}@media(max-width:800px){#window img{height:45svh}h1{top:8%;font-size:14vw}header{padding:22px 4%;font-size:13px}}`,
 init(){
const lens=$('#zoom')
$('img').onpointermove=e=>{
 const x=e.offsetX,y=e.offsetY
 Object.assign(lens.style,{display:'block',left:x+'px',top:y+'px',backgroundSize:(2*Math.min(e.target.width,e.target.height*e.target.naturalWidth/e.target.naturalHeight))+"px auto",backgroundRepeat:"no-repeat",backgroundPosition:"calc(50% + "+(e.target.width-2*x)+"px) calc(50% + "+(e.target.height-2*y)+"px)"})
}
$('img').onpointerleave=()=>lens.style.display='none'
watch(()=>{
 const frame=$('#frame'),i=index('shape')
 frame.style.setProperty('--curve',['50%','18%','50%'][i])
 frame.style.setProperty('--tone',['#754018','#1d308d','#566537'][index('color')])
 all('i').forEach(el=>el.style.aspectRatio=[1,1.6,1.8][i])
 $('h3').textContent=['Atlas · 115 €','Duna · 135 €','Polo · 159 €'][i]
})
save('Mi montura',()=>$('h3').textContent+' · '+selected('color'))
 }
}
