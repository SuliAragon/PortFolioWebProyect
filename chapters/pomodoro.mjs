export const before="<div class=\"pad cols\"><h2>48"
export const middle=`<div class="chapter" id="classics"><h2>Le specialità</h2><button><img loading="lazy" src="../img/italy.jpg" alt=""><span><b>Picante y ahumada</b>Tomate, mozzarella, pepperoni y aceitunas. El toque salado de la aceituna equilibra el picante. Precio de la combinación, 14 €.<em>Montar esta pizza ↑</em></span></button><button><img loading="lazy" src="../img/slice.jpg" alt=""><span><b>Setas y doble queso</b>Champiñón laminado y mozzarella extra que se funde en el centro. Pídela para compartir recién hecha. 14,50 €.<em>Montar esta pizza ↑</em></span></button><button><img loading="lazy" src="../img/pizza.jpg" alt=""><span><b>Margherita</b>Albahaca fresca, tomate y mozzarella sobre la masa de la casa. Sale por 11 € y sirve de base para todas las demás.<em>Montar esta pizza ↑</em></span></button></div>`
export const end=`<div class="chapter" id="extras"><h2>Per la tavola</h2><div><strong>Aceitunas aliñadas</strong> · 3,50 €<p>Con ajo, naranja y hojas de laurel. Una ración para el centro de la mesa.</p><button>Sumar a la mesa ＋</button></div><div><strong>Ensalada de rúcula</strong> · 7 €<p>Tomate, rúcula y lascas de queso curado con vinagreta de limón.</p><button>Sumar a la mesa ＋</button></div><div><strong>Tiramisú de la casa</strong> · 5 €<p>Bizcocho al café, crema de mascarpone y una última capa de cacao.</p><button>Sumar a la mesa ＋</button></div><div id="kitchen"><h3>Marchando…</h3><ol></ol><output>Empieza por una pizza o un entrante.</output><br><button>Vaciar mesa</button></div></div>
<div class="chapter" id="corner"><h2>La mesa de la esquina</h2><p>Tenemos unas pocas mesas altas para comer de pie o esperar mientras gira la pizza en el horno. Si vienes con amigos, pedid las pizzas por tandas y compartidlas a medida que salen.</p><b>Pomodoro!　Mié a dom · 19–24 h</b> <a href="mailto:hola@pomodoro.example">hola@pomodoro.example</a>　<a href="../" aria-label="Volver al portfolio">↖ Portfolio</a></div>`
export const css=`#classics{padding:7%;background:#fff1cf;color:#ad2015}#classics button{display:flex;text-align:left;align-items:center;gap:5%;padding:24px 0;border-top:2px solid;width:100%}#classics img{width:28%;aspect-ratio:1;border-radius:50%;transition:.35s}#classics button:hover img{transform:rotate(12deg)}#classics b,#classics em{display:block;font:italic clamp(24px,3vw,60px) Fraunces;margin-bottom:12px}#classics em{font-size:16px;margin-top:12px}#extras{padding:6% 10%;background:#30523e}#extras>div{padding-block:26px;border-top:1px dashed}#extras button{padding-top:12px;text-decoration:underline}#extras #kitchen{background:#fff8df;color:#251811;transform:rotate(-1deg);padding:30px;font:18px monospace;margin:20px 0}#corner{padding:8%;background:linear-gradient(#3b0f09bb,#3b0f09bb),url(../img/dish.jpg) center/cover}#corner b{display:block;margin:24px 0}`
export function enhance(){
els('#classics button').forEach((btn,i)=>btn.onclick=()=>{
 all('input').forEach((input,j)=>input.checked=i===0?j<2:i===1&&j>1)
 all('input')[0].dispatchEvent(new Event('input',{bubbles:true}))
 reveal(el('#pie'))
})
let total=0
function add(label,price){
 const li=document.createElement('li');li.textContent=label+' · '+eur(price)
 el('#kitchen ol').append(li)
 total+=price;el('#kitchen output').textContent='Mesa de prueba · '+eur(total)
}
els('#extras>div:not(#kitchen) button').forEach((b,i)=>b.onclick=()=>add(b.parentElement.querySelector('strong').innerText,[3.5,7,5][i]))
el('#kitchen button').onclick=()=>{total=0;el('#kitchen ol').replaceChildren();el('#kitchen output').textContent='Mesa vacía'}
finish=()=>{add(['Margherita',...all('input:checked').map(b=>b.parentNode.textContent)].join(' + '),11+all('input').reduce((n,b,i)=>n+(b.checked?[1,2,1.5,2][i]:0),0));reveal(el('#kitchen'))}
}
