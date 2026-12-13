import {img, choices, action, photo} from './ui.mjs'
export default {
 html:`${photo('surf',`<div class="center"><b class="logo">≋ SAL</b><h1>Al agua.</h1><p>Escuela de surf　 /　 Playa de Somo</p><div class="surfNav"><a class="cta" href="#test">Encuentra tu ola ↓</a><a href="#primera">Mi primera clase</a><a href="#curso">Curso de 3 días</a></div></div><svg viewBox="0 0 1200 100"><path fill="#fffde7" d="M0 50Q150 -40 300 50T600 50T900 50T1200 50V100H0Z"/></svg>`)}
<section class="pad cols" id="test"><div><small>Test de nivel · Somo</small><h2>¿Qué tal te llevas con la tabla?</h2>${choices('level','Es mi primera vez|Ya me levanto|Cojo olas solo')}</div><article class="stack">${img('coast','Costa cantábrica')}<h3></h3><p></p><label>Grupo de <select id="people">${[1,2,3,4,5,6].map(n=>`<option value="${n}" ${n===2?'selected':''}>${n} ${n===1?'surfista':'surfistas'}</option>`).join('')}</select></label>${action('')}</article></section>
<div class="pad"><h2>Antes de mojarte</h2><div id="bolsa"><p><b>Lo traes tú</b><br>Bañador, toalla y una bolsa para la vuelta. La ropa seca puede quedarse en las taquillas.</p><p><b>Lo ponemos aquí</b><br>Te probamos el neopreno y te asignamos una tabla de espuma según tu altura y nivel.</p></div><p>≋　Si el mar cambia, el equipo te propondrá otra hora o un cambio de fecha.</p></div>`,
 css:`#bolsa{display:flex;flex-wrap:wrap;gap:24px;margin:2em 0}#bolsa p{margin:0;flex:1 1 235px;background:#d1f6ed;padding:32px;border-radius:4px 60px 4px 40px}#bolsa p+p{background:#ffea71}#bolsa b{font:italic 26px Fraunces;line-height:2}h2,h3{font-family:"DM Sans",sans-serif;font-weight:800;font-style:italic;letter-spacing:-.05em}h2{font-size:clamp(38px,5.4vw,82px)}body p{font-weight:400}.surfNav{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:22px;margin:26px auto 0;font-size:16px}.cover .surfNav .cta{margin:0}.surfNav a:not(.cta){text-shadow:0 1px 5px #003942;font-weight:700}@media(max-width:700px){.surfNav{flex-direction:column;gap:15px}}body{--paper:#fffde7;--ink:#003942;--display:Fraunces;--weight:500}.cover{position:relative;display:grid;place-items:center;min-height:84svh;background:linear-gradient(#00384155,#00384155),var(--image) center/cover}.cover h1{font-size:17vw;font-style:italic}.cover svg{position:absolute;bottom:-1px;width:150%;pointer-events:none;animation:tide 6s ease infinite alternate}.cover{overflow:hidden}.cover .cta{margin:30px;background:#ffe43e;color:#154847}@keyframes tide{to{transform:translateX(-15%)}}article img{height:210px;border-radius:120px}article h3{margin:0}`,
 init(){
watch(()=>{
 const i=index('level')
 $('article h3').textContent=['Espuma · 2 horas','Tres días en el pico','Lectura de olas · 2 horas'][i]
 $('article p').textContent=['Conoce la tabla en la arena y practica tu primera puesta en pie.','Tres mañanas para trabajar el equilibrio y empezar a girar.','Perfecciona la remada y la elección de ola con vídeo.'][i]
 $('#save').textContent='Elegir horario · '+eur([35,95,48][i]*value('people'))
})
save('Plan de surf',()=>$('article h3').textContent+' · '+value('people')+' plazas\n'+$('#save').textContent)
 }
}
