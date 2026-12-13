export const before="<div class=\"cols pad\"><h2>Del"
export const middle=`<section class="chapter" id="reloj"><h2>Mientras duerme León</h2><div class="dial"><i></i><button data-index="0">13:00</button><button data-index="1">16:00</button><button data-index="2">19:00</button><button data-index="3">07:00</button></div><output></output></section>
<aside class="chapter" id="sunday"><h2>El desayuno del domingo</h2><p>El fin de semana apartamos una mesa junto al escaparate. A partir de las nueve salen las espirales pequeñas para tomar allí, con café de filtro y un cuenco de fruta. Las piezas para llevar salen en la segunda hornada.</p><button data-load='{"batch":1}' data-target="horno">Ver la hornada dulce ↗</button></aside>`
export const end=`<div class="chapter" id="aprovecha"><h2>Hasta la última miga</h2><p><em>Al día siguiente　</em><b>Tostada de aceite.</b> Corta una rebanada gruesa, dórala por ambos lados y termina con tomate rallado, escamas de sal y aceite de oliva.</p><p><em>A los tres días　</em><b>Picatostes de centeno.</b> Rompe la hogaza con las manos, mezcla con aceite y tomillo y tuesta hasta que los bordes estén crujientes.</p><p><em>Para el domingo　</em><b>Pudin de canela.</b> Desmenuza las espirales en una fuente. Empápalas en la mezcla de tu flan favorito y hornéalas al baño maría.</p></div>
<div class="chapter" id="mesa"><h2>¿Cuántas hogazas?</h2>Una rebanada generosa de 100 g por comensal.<div><button aria-label="Menos personas">−</button><output></output><button aria-label="Más personas">+</button></div><a href="#horno"></a></div>
<div class="chapter" id="baker">✺　Trigal · León　✺<p>Mar a dom · 07–15 h<br><a href="mailto:hola@trigal.example">hola@trigal.example</a>　<a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></p></div>
<dialog class="chapter" id="resguardo"><b>TRIGAL / ENCARGO DE PRUEBA</b><output></output>Sin reserva efectiva.<br><button>Cerrar vale</button></dialog>`
export const css=`#reloj{text-align:center;background:#54240f;color:#fee4aa;padding:6%}.dial{width:min(72vw,330px);aspect-ratio:1;margin:38px auto;position:relative;border-radius:50%;border:4px double}.dial i{position:absolute;height:34%;left:50%;bottom:50%;width:4px;background:currentColor;transform-origin:bottom;transition:.45s}.dial button{position:absolute;transform:translate(-50%,-50%);background:#fee4aa;color:#54240f;border-radius:50%;padding:14px}#reloj output{display:block;max-width:460px;margin:auto}#sunday{padding:9% 12%;background:linear-gradient(#25100099,#251000bb),url(../img/bakery.jpg) center/cover;color:white}
#aprovecha{padding:6%;background:#fffaf0}#aprovecha p{border-bottom:1px dashed;padding:18px 0}#aprovecha em{display:block;font:italic 24px Fraunces}#mesa,#baker{text-align:center;padding:5%}#mesa button{font-size:32px;padding:12px}#mesa div{display:flex;justify-content:center;align-items:center;gap:22px}#baker{border-top:5px dotted;font:italic 35px Fraunces}#baker p{margin:20px auto;font:16px 'DM Sans'}#resguardo{font-family:monospace;border-block:4px dashed}#resguardo output{display:block;padding:18px 0}`
export function enhance(){
const phases=[["Refresco", "Reservamos parte de la masa madre del día anterior y la alimentamos con harina y agua.", "13:00"], ["Amasado", "Unimos la masa madre con el resto de la harina. Entre pliegues, dejamos que la masa descanse.", "16:00"], ["Reposo en frío", "Cada pieza duerme en su cesto de lino. El frío alarga la fermentación y da sabor a la miga.", "19:00"], ["Primer fuego", "Marcamos la superficie con una cuchilla y cargamos el horno. La corteza cruje al enfriarse.", "07:00"]]
els('.dial button').forEach((btn,i)=>{
 const r=i*Math.PI/2
 btn.style.cssText='left:'+(50+49*Math.sin(r))+'%;top:'+(50-49*Math.cos(r))+'%'
 btn.onclick=()=>{el('.dial i').style.transform='rotate('+i*90+'deg)';el('#reloj output').textContent=phases[i][0]+'\n'+phases[i][1]}
})
el('.dial button').click()
let n=8
function bread(){el('#mesa output').textContent=n+' personas';el('#mesa a').textContent='Ver hornada · '+Math.ceil(n/7)+' × 700 g'}
els('#mesa button').forEach((b,i)=>b.onclick=()=>{n=Math.max(1,n+(i?1:-1));bread()})
bread()
finish=(_,text)=>{el('#resguardo output').textContent=text;popExtra()}
function popExtra(){el('#resguardo').showModal()}
el('#resguardo button').onclick=()=>el('#resguardo').close()
}
