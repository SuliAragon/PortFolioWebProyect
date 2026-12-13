import {img, action} from './ui.mjs'
export default {
 html:`<div class="center" style="border-bottom:7px double;padding:14px;font:700 14px Fraunces;letter-spacing:.15em">FORNO A LEGNA　 /　 CÁDIZ　 /　 19—24 H</div>
<header class="center"><h1>Pomodoro</h1><p>Pizzería napolitana　✷　Recogida en el local</p></header>
<section class="wrap cols"><div id="pie">${img('pizza','Pizza margherita')}<div id="toppings"></div></div><article class="stack"><h2>Hazla a tu gusto</h2><p>Margherita · Tomate, mozzarella y albahaca. Base de 11 €.</p>${['Aceitunas','Pepperoni','Champiñón','Extra de queso'].map((x,i)=>`<label class="between"><span><input type="checkbox"> ${x}</span>+${[1,2,1.5,2][i]} €</label>`).join('')}${action('')}</article></section>
<div class="pad cols"><h2>48 horas de masa.<br>90 segundos de horno.</h2><div><aside id="cucina">La harina de trigo vuela por todo el obrador. Todas nuestras pizzas contienen gluten.<br><br><em>Para llevar</em><br>Recoge tu pedido en el horno de miércoles a domingo, de 19 a 24 h.</aside></div></div>`,
 css:`#cucina{padding:24px;border:4px double;transform:rotate(-2deg)}#cucina em{font-size:1.5em}
body{--display:Fraunces;--weight:500}.strip{color:#ad2015}h1{font-size:14vw;font-style:italic}header{padding:3vw}#pie{position:relative}#pie img{border-radius:50%;aspect-ratio:1;box-shadow:8px 12px 0 #520808}#toppings i{position:absolute;transform:translate(-50%,-50%);font-style:normal;font-size:clamp(18px,3vw,60px)}article{background:#fff1cf;color:#951407;padding:3vw;border-radius:24px;--button:#ad2015;--text:white}label{border-bottom:1px dashed;padding-bottom:12px;cursor:pointer}h2{margin:0}@media(max-width:800px){#pie{width:75%;margin:auto}article{padding:22px}header{padding:28px 0}}`,
 init(){
watch(()=>{
 let cost=11
 $('#toppings').replaceChildren()
 all('input').forEach((box,i)=>{
 if(!box.checked)return
 cost+=[1,2,1.5,2][i]
 for(let j=0;j<7;j++){
 const dot=document.createElement('i'),angle=j*.898+i*.33
 dot.textContent=['🫒','🔴','🍄','🧀'][i]
 dot.style.left=50+Math.cos(angle)*(14+i*8)+'%'
 dot.style.top=50+Math.sin(angle)*(14+i*8)+'%'
 $('#toppings').append(dot)
 }
 })
 $('#save').textContent='Añadir a la mesa · '+eur(cost)
})
save('Comanda',()=>['Margherita',...all('input:checked').map(b=>b.closest('label').innerText),$('#save').textContent].join('\n'))
 }
}
