'use strict';
const $=q=>document.querySelector(q);
const icons={
 menu:'M2 5h20M2 12h20M2 19h20',down:'M5 9l7 7 7-7',
 arrow:'M2 12h19M14 5l7 7-7 7',close:'M5 5l14 14M5 19L19 5',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
 heart:'M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-7 10-10 13Z',
 bag:'M4 7h16l1 15H3ZM8 9V6a4 4 0 1 1 8 0v3',
 filter:'M2 7h4m4 0h12M2 17h12m4 0h4M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0'
};
const icon=name=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
$('.tape').innerHTML=('<b>✳</b> Black Cat <b>✳</b> Drop 01 <b>✳</b> Streetwear <b>✳</b> Broken Hearts ').repeat(5);
let dots='';
for(let i=1;i<110;i++){
 const [x,y]=[[1090,118],[185,450],[508,545],[1070,411]][i%4];
 dots+=`<circle cx="${x+Math.sin(i*8)*i}" cy="${y+Math.cos(i*13)*i*.54}" r="${i%7===0?3.5:1.2}" fill="var(--lime)"/>`;
}
$('#dots').innerHTML=dots;
const sizes=['XS','S','M','L','XL','XXL'];
const items=[
 {name:'Night Shift',type:'Hoodie',color:'Negro',price:79,g:460,fit:'Oversized',copy:'Negro lavado, hombros caídos y capucha doble. Roto ocupa el pecho y deja dos pequeños corazones bajo la capucha.',w:56,l:65},
 {name:'White Noise',type:'Camiseta',color:'Blanco',price:39,g:260,fit:'Oversized',copy:'Punto pesado, manga amplia y cuello de canalé. Un lienzo blanco para el grafiti de Roto y dos corazones en la nuca.',w:54,l:66},
 {name:'Back Alley',type:'Sudadera sin capucha',color:'Gris carbón',price:65,g:400,fit:'Relaxed',copy:'Un parche gráfico al pecho y un mural a la espalda. Cuello redondo y puños acanalados para llevarla sobre tu camiseta favorita.',w:53,l:64},
 {name:'Acid Rush',type:'Hoodie',color:'Lima flúor',price:95,g:480,fit:'Boxy',copy:'Doble estampado, capucha amplia y un tono lima que se reconoce desde la otra acera. Edición numerada de 100 piezas.',w:58,l:63}
].map((p,id)=>({...p,id,material:id===1?'100 % algodón peinado':'Felpa de 80 % algodón y 20 % poliéster',sizes:id===3?sizes.slice(1,5):sizes}));
const collection=[
 {name:'Side Quest',type:'Pantalón cargo',price:75,fit:'Wide leg',color:'Negro',material:'Sarga de algodón',g:340,copy:'Bolsillos de fuelle y cordones lima para ajustar la cintura. El bajo ancho cae sobre la zapatilla.',w:34,l:101},
 {name:'After Hours',type:'Vaquero',price:85,fit:'Baggy',color:'Gris lavado',material:'Denim 100 % algodón',g:410,copy:'Denim lavado de pernera amplia. Busca el corazón roto en el bolsillo pequeño.',w:35,l:102},
 {name:'Half Pipe',type:'Bermuda',price:55,fit:'Baggy',color:'Negro',material:'Denim 100 % algodón',g:360,copy:'Largo a la rodilla, pierna ancha y firma blanca en el bajo. Combínala con los calcetines Heartbeat.',w:35,l:53},
 {name:'Varsity 09',type:'Chaqueta',price:129,fit:'Oversized',color:'Negro',material:'Paño de lana y poliéster',g:520,copy:'Mangas marfil, broches metálicos y las iniciales BC en relieve con un filo lima.',w:55,l:63,care:'Limpieza profesional. Guarda la chaqueta en una percha ancha.'},
 {name:'Tag Cap',type:'Gorra',price:29,fit:'Ajustable',color:'Negro',material:'Sarga de algodón · 54–62 cm',copy:'Seis paneles, visera curva y la firma de BLACK CAT bordada en blanco.',care:'Limpia a mano con un paño húmedo sin doblar la visera.'},
 {name:'Highlighter',type:'Gorro',price:25,fit:'Elástico',color:'Lima flúor',material:'Punto acrílico · 54–60 cm',copy:'Canalé grueso y vuelta ancha. La etiqueta negra marca el contraste sobre el lima.',care:'Lava a mano en frío y seca en plano.'},
 {name:'Cross Town',type:'Bandolera',price:35,fit:'Correa regulable',color:'Negro',material:'Nailon · 19 × 17 × 6 cm',copy:'Dos bolsillos, cremalleras con tiradores flúor y una correa que puedes llevar cruzada.',care:'Limpia con un paño húmedo y seca al aire.'},
 {name:'Heartbeat',type:'Calcetines',price:14,fit:'Media caña',color:'Blanco',material:'Algodón, poliamida y elastano',sizes:['36–40','41–46'],copy:'Un corazón roto en cada tobillo. Dos franjas negras rematan el canalé blanco.'}
];
const sculptures=[
 ['Low Key','Lima flúor','Cabeza baja y manos en el bolsillo. La primera sudadera de Roto, salpicada de tinta hasta los puños.'],
 ['Blackout','Negro','Brazos cruzados y barbilla alta. Las gotas en brillo destacan sobre la sudadera negra mate.'],
 ['Off Beat','Blanco','Roto ladea la cabeza y esconde las manos detrás de la espalda. Rosa y cian sobre blanco.'],
 ['Last Tag','Violeta','Un pie en el aire y el aerosol en la mano. El último trazo de la noche sigue fresco.']
];
collection.push(...sculptures.map(([name,color,copy])=>({name:'Roto · '+name,type:'Figura de vinilo',color,copy,material:'Vinilo mate · 28 cm aprox.',price:89,fit:'Serie 01',sizes:['28 cm'],care:'Usa un paño suave y seco. Evita el sol directo y los productos abrasivos.'})));
collection.forEach(p=>items.push({...p,id:items.length,sizes:p.sizes||(items.length<8?sizes:['Única'])}));
const newFigures=[
 ['Samurai','Rojo y negro','Armadura de placas, cordón carmesí y katana envainada. Roto monta guardia con los brazos cruzados.'],
 ['Cyberpunk','Cromo','Reflejos de cromo y líneas de luz cian y rosa sobre el negro de la ciudad.'],
 ['Skeleton','Negro y lima','Costillas y huesos en lima flúor sobre una silueta negra. Roto abre los brazos.'],
 ['Gold','Oro','Acabado dorado metalizado de las orejas a las suelas. Solo los ojos conservan el rojo.'],
 ['Astronaut','Blanco','Casco transparente, traje acolchado y una señal de paz desde la órbita.'],
 ['Ghost','Azul hielo','Una silueta en movimiento. El acabado translúcido deja pasar la luz entre los pliegues.']
];
newFigures.forEach(([name,color,copy])=>items.push({...items[12],id:items.length,name:'Roto · '+name,fit:'Serie 02',price:99,material:'Vinilo · 28 cm aprox.',color,copy}));
items.slice(12).forEach(p=>p.figure=true);
const basics=[
 ['Chalk','Camiseta','Marfil',35,250,54,66,'Punto grueso en tono marfil. Un pequeño bordado negro en el pecho y la espalda limpia.'],
 ['Ink','Camiseta','Negro lavado',35,250,54,66,'Negro lavado y hombro caído. Solo dos iniciales bordadas en blanco.'],
 ['Cloud','Hoodie','Gris jaspeado',69,430,56,65,'Capucha doble sin cordones, bolsillo canguro y bordado en gris sobre gris.'],
 ['Drift','Pantalón','Negro',59,380,34,101,'Felpa de pierna recta y cintura elástica. Cordones al tono y un bordado pequeño en la cadera.']
];
basics.forEach(([name,type,color,price,g,w,l,copy],i)=>items.push({id:items.length,basic:true,tile:i,name,type,color,price,g,w,l,copy,sizes,fit:i===3?'Wide leg':'Oversized',material:i<2?'100 % algodón peinado':'Felpa de algodón y poliéster'}));
const formats=[
 ['Mini',20,25,14],['S',25,30,17],['M',35,30,22],['L',45,40,27],['XL',70,35,34],['XXL',90,40,42],['3XL',120,60,55]
].map(([label,w,h,price])=>({label,w,h,price,size:w+' × '+h+' cm',file:w<h?'mobile':'desktop'}));
const wallpapers=['Samurai','Ghost'].map((name,i)=>{
 const p={id:items.length,name:'Desk Mat · '+name,art:name.toLowerCase(),color:i?'Azul hielo':'Rojo y negro',type:'Alfombrilla de ratón',price:formats[0].price,sizes:formats.map(f=>f.size),fit:'Desk Mat',copy:'Superficie textil, borde cosido y base de caucho antideslizante de 3 mm.'};
 items.push(p);return p;
});
// Se añaden después de las alfombrillas para conservar las referencias guardadas.
const layers=[
 ["Shade","Camiseta de manga larga","Carbón",39,270,54,67,"Punto de algodón","Oversized","Puños de canalé, bajo recto y hombros caídos. El bordado gris queda a la altura del pecho."],
 ["Oat","Sudadera","Crema",59,410,55,63,"Felpa de algodón","Boxy","Cuello redondo y bajo acanalado. La felpa gruesa da cuerpo a las mangas sin alargar la prenda."],
 ["Zip","Hoodie con cremallera","Negro",75,440,56,65,"Felpa de algodón y poliéster","Oversized","Cremallera negra de arriba abajo, bolsillo dividido y capucha doble. El monograma se funde con la felpa."],
 ["Mist","Bermuda","Gris jaspeado",39,330,34,51,"Felpa de algodón","Relaxed","Bermuda de pernera amplia con cintura elástica y cordón al tono. Combínala con la sudadera Cloud."],
 ["Dune","Sobrecamisa","Piedra",79,310,55,68,"Sarga de algodón","Boxy","Dos bolsillos con solapa y botones al tono. El corte amplio deja espacio para una camiseta debajo."],
 ["Pitch","Polo","Negro",45,260,53,65,"Piqué de algodón","Boxy","Cuello de punto, tres botones y manga amplia. Un bordado en gris oscuro remata el pecho."],
 ["Sand","Pantalón chino","Arena",65,300,35,102,"Sarga de algodón","Wide leg","Pernera ancha y recta, cintura con trabillas y pinza discreta. Llévalo con el polo Pitch."],
 ["Gale","Cortavientos","Grafito",85,145,56,64,"Nailon","Relaxed","Cuello alto, bolsillos oblicuos y elástico en los puños y el bajo. Una capa ligera para el entretiempo."]
];
layers.forEach(([name,type,color,price,g,w,l,material,fit,copy],i)=>{
 const p={id:items.length,basic:true,tile:i%4,sheet:i<4?'essentials-2':'essentials-3',name,type,color,price,g,w,l,material,fit,copy,sizes};
 if(type==='Cortavientos')p.care='Cierra la cremallera y lava en frío. Seca al aire y evita la plancha.';
 items.push(p);
});
const priceFor=(p,size)=>p.art&&size?formats.find(f=>f.size===size).price:p.price;
const groups={'Todo':items.slice(0,12),'Camisetas':[items[1]],'Sudaderas':[items[0],items[2],items[3]],'Pantalones':items.slice(4,7),'Chaquetas':[items[7]],'Accesorios':items.slice(8,12)};
let group='Todo';
const faq=[
 ['¿Cuánto tarda el envío?','España peninsular · Entrega estimada en 2–4 días laborables. Envío estándar de 4,95 € o gratis desde 80 €.'],
 ['¿Cómo cambio o devuelvo una prenda?','Tienes 30 días desde la entrega. Escríbenos con el número de pedido y la prenda. Te indicaremos cómo devolverla o cambiar de talla. Conserva las etiquetas y prueba la prenda sin lavarla.'],
 ['¿Qué talla elijo?','Cada ficha incluye medidas de la prenda en plano. Compara el ancho y el largo con una prenda tuya. Si buscas el corte de las fotos, empieza por tu talla habitual.'],
 ['¿Cómo cuido el estampado?','Lava del revés a 30 °C con colores similares y sin lejía. Seca al aire, evita la secadora y no planches directamente sobre la tinta.'],
 ['¿Volverá la edición limitada?','Acid Rush está diseñada para una única tirada numerada. Las demás prendas sí pueden volver. Apúntate al club para conocer los próximos drops.']
];
const fold=([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`;
$('#faq').innerHTML=faq.map(fold).join('');
const money=n=>n.toLocaleString('es-ES',{style:'currency',currency:'EUR',minimumFractionDigits:Number.isInteger(n)?0:2});
const load=(key,def)=>{try{return JSON.parse(localStorage.getItem('bc-'+key))??def}catch{return def}};
const save=(key,v)=>{try{localStorage.setItem('bc-'+key,JSON.stringify(v));return true}catch{return false}};
let cart=load('cart',[]), saved=load('saved',[]), chosen='',current=0,slide=0,view='';
const modal=$('dialog'),content=$('#content');
function show(html,mode,wide=false){
 view=mode;modal.classList.toggle('wide',wide);content.innerHTML=html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
const button=(action,label,cls='cta',id='')=>`<button class="${cls}" data-action="${action}" data-id="${id}">${label}</button>`;
function photo(id,side=0){
 const p=items[id];
 if(p.art)return '<span class="photo matThumb" style="background-image:url(assets/'+p.art+'-desktop.png)"></span>';
 if(id>=16){
   const n=p.basic?p.tile:id-16,cols=p.basic?2:3;
   return '<span role="img" aria-label="'+p.name+'" class="photo" style="background-image:url(assets/'+(p.sheet||(p.basic?'essentials':'series'))+'.png);background-size:'+cols*100+'% 200%;background-position:'+n%cols*100/(cols-1)+'% '+Math.floor(n/cols)*100+'%"></span>';
 }
 const sheet=['shop','bottoms','gear','tall'][Math.floor(id/4)];
 const pos=side===2?[0,0,100,50][id]+'% 50%':(id%2)*100+'% '+(id%4>1?100:0)+'%';
 return '<span role="img" aria-label="'+items[id].name+' · '+['frontal','espalda','en la calle'][side]+'" class="'+(side===2?'look':'photo '+sheet+(side?' back':''))+'" style="--xy:'+pos+'"></span>';
}
const fav=id=>`<button data-action="fav" data-id="${id}" class="fav" aria-label="Favorito · ${items[id].name}">${icon('heart')}</button>`;
function refresh(){
 $('#count').textContent=cart.reduce((sum,c)=>sum+c.qty,0);
 $('[data-action="saved"]').classList.toggle('active',!!saved.length);
 document.querySelectorAll('.fav').forEach(el=>{let on=saved.includes(+el.dataset.id);el.classList.toggle('active',on);el.setAttribute('aria-pressed',on)});
}
const options=(label,values)=>`<select aria-label="${label}"><option value="">${label}</option>${values.map(v=>'<option>'+v+'</option>').join('')}</select>`;
const unique=values=>[...new Set(values)];
function drawFilters(){
 const list=groups[group];
 $('#filters').innerHTML=options('Prenda',unique(list.map(p=>p.type)))+options('Color',unique(list.map(p=>p.color)))+options('Talla',unique(list.flatMap(p=>p.sizes)))+options('Ordenar por',['Precio ascendente','Precio descendente'])+button('reset','Limpiar','link');
}
function quick(p){
 return '<div class="quick">'+p.sizes.map(s=>'<button data-action="quick" data-id="'+p.id+'" data-size="'+s+'" aria-label="Añadir '+p.name+' · '+s+'">'+(p.sizes.length===1?'Añadir +':s)+'</button>').join('')+'</div>';
}
function card(p){
 return '<article>'+button('product',photo(p.id)+(p.id===3?'<span class="tag">Limitada</span>':'')+'<span class="row"><strong>'+p.name+'</strong>'+money(p.price)+'</span><small>'+p.type+' · '+(p.figure?'28 cm':p.color)+'</small>','product',p.id)+fav(p.id)+quick(p)+'</article>';
}
function catalog(){
 const [type,color,size,sort]=Array.from(document.querySelectorAll('#filters select'),s=>s.value);
 const results=groups[group].filter(p=>(!type||p.type===type)&&(!color||p.color===color)&&(!size||p.sizes.includes(size)));
 if(sort)results.sort((a,b)=>(a.price-b.price)*(sort.includes('ascendente')?1:-1));
 $('.filterBtn').innerHTML='Filtros'+([type,color,size,sort].some(Boolean)?' ('+results.length+')':'')+icon('filter');
 $('#categories').innerHTML=Object.keys(groups).map(t=>button('group',t,t===group?'selected':'')).join('')+'<a href="#essentials">Essentials ↘</a><a href="#vinilo">Figuras ↘</a><a href="#fondos">Alfombrillas ↘</a>';
 $('#products').innerHTML=results.map(card).join('')||'<div>Sin coincidencias.'+button('reset','Limpiar filtros','link')+'</div>';
 refresh();
}
$('#filters').onchange=catalog;
$('#figures').innerHTML=items.slice(12,16).map(card).join('');
const basicGroups={
 'Todo':[],
 'Camisetas y polos':['Camiseta','Camiseta de manga larga','Polo'],
 'Sudaderas':['Hoodie','Hoodie con cremallera','Sudadera'],
 'Pantalones':['Pantalón','Bermuda','Pantalón chino'],
 'Chaquetas':['Sobrecamisa','Cortavientos']
};
function showBasics(group){
 const types=basicGroups[group];
 $('#basics').innerHTML=items.filter(p=>p.basic&&(!types.length||types.includes(p.type))).map(card).join('');
 for(const b of $('#basicFilters').children)b.setAttribute('aria-pressed',String(b.textContent===group));
 refresh();
}
$('#basicFilters').innerHTML=Object.keys(basicGroups).map(label=>'<button>'+label+'</button>').join('');
$('#basicFilters').onclick=e=>{if(e.target.matches('button'))showBasics(e.target.textContent)};
showBasics('Todo');
$('#series').innerHTML=items.slice(16,22).map(card).join('');
$('#walls').innerHTML=wallpapers.map(p=>`<article>
 <div class="wallart"><img loading="lazy" src="assets/${p.art}-desktop.png" alt="Fondo de escritorio de Roto ${p.art}"><img loading="lazy" src="assets/${p.art}-mobile.png" alt="Fondo de móvil"></div>
 <h3>Roto ${p.art}</h3>
 <div class="downloads"><a download href="assets/${p.art}-mobile.png">↓ Móvil</a><a download href="assets/${p.art}-desktop.png">↓ Escritorio</a></div>
 ${button('product','Alfombrilla desde 14 € '+icon('arrow'),'cta',p.id)}</article>`).join('');
function mat(p){
 chosen=p.sizes[0];
 show(`<div class="detail"><article><div id="matPreview"></div>${fav(p.id)}<p id="dim"></p></article><div>
 <small>Alfombrilla de ratón</small><h2>${p.name}</h2><p>${p.copy}</p>
 <label>Medidas en centímetros<select id="format">${formats.map(f=>'<option>'+f.label+' · '+f.size+' · '+money(f.price)+'</option>').join('')}</select></label>
 ${button('add','Añadir al carrito')} ${fold(faq[0])}${fold(['Cuidados','Limpia con un paño húmedo y deja secar en plano.'])}</div></div>`,'product',true);
 const format=$('#format');
 format.onchange=()=>{
   const f=formats[format.selectedIndex];chosen=f.size;
   $('#matPreview').innerHTML='<div class="mat" style="aspect-ratio:'+f.w+'/'+f.h+';width:'+Math.min(90,85*f.w/f.h)+'%;background-image:url(assets/'+p.art+'-'+f.file+'.png);background-position:'+(f.file==='mobile'?'center 63%':'right top')+'"></div>';
   $('#dim').textContent=f.size+' · Diseño '+(f.file==='mobile'?'vertical':'horizontal');
   $('#content [data-action="add"]').textContent='Añadir al carrito · '+money(f.price);
 };
 format.onchange();refresh();
}
const streetOutfits=[[1,6,11],[0,4],[7,5],[3,5,8],[2,4,9],[1,5,10]];
const essentialsOutfits=[[22,25],[23],[24,25],[28,31],[29],[30],[32],[33,34],[35]];
const outfits=streetOutfits.concat(essentialsOutfits);
let runway=false;
function shot(i,onStage=runway){
 const basic=i>=streetOutfits.length;
 const index=basic?i-streetOutfits.length:i;
 const sheet=(basic?'simple':onStage?'walk':'city')+'ABC'[Math.floor(index/3)]+(!basic&&onStage?'.png':'.jpg');
 const alt=outfits[i].map(n=>items[n].name).join(', ');
 return '<span class="walk" role="img" aria-label="Modelo con '+alt+'" style="background-image:url(assets/'+sheet+');background-position:'+index%3*50+'% center"></span>';
}
function gallery(basic){
 const group=basic?essentialsOutfits:streetOutfits;
 const host=basic?$('#basicRail'):$('#rail');
 const position=host.scrollLeft;
 host.innerHTML=group.map((ids,i)=>{
  const key=basic?streetOutfits.length+i:i;
  return button('outfit',shot(key)+'<span class="row">Look 0'+(i+1)+'<span>Ver prendas ↗</span></span>','outfit',key)
 }).join('');
 host.scrollLeft=position;
}
gallery(false);gallery(true);
$('.featuredShot').innerHTML=shot(1);
$('#featuredBuy').innerHTML=button('product',photo(4)+'<strong>Side Quest · 75 € ↗</strong>','featureProduct',4)+'<small>Añadir por talla</small>'+quick(items[4]);
drawFilters();catalog();
function addProduct(id,size){
 const found=cart.find(c=>c.id===id&&c.size===size);
 if(found)found.qty++;else cart.push({id,size,qty:1});
 commit();
}
function moveRail(dir,rail){
 const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
 const end=rail.scrollWidth-rail.clientWidth;
 rail.scrollTo({left:dir>0&&rail.scrollLeft>=end-2?0:dir<0&&rail.scrollLeft<2?end:rail.scrollLeft+step*dir,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
$('.looks').innerHTML=[1,3,2].map(id=>button('product',photo(id,2)+'<strong>'+items[id].name+' ↗</strong>','',id)).join('');
function changeSlide(step){
 slide=(slide+step+3)%3;
 $('#slide').textContent='0'+(slide+1);
 $('.hero').className='hero scene'+slide;
 $('.edition').textContent=['Drop 01','White Noise','Acid Rush'][slide];
 $('.heroCopy p').textContent=['Dos corazones rotos. Nueve vidas.','Algodón pesado. Corte oversized.','Edición limitada · 100 piezas.'][slide];
 $('.heroCopy a').innerHTML=(slide?'Ver prenda':'Comprar el drop')+' '+icon('arrow');
 $('.heroCopy a').onclick=slide?e=>{e.preventDefault();product(slide===1?1:3)}:null;
}
function guide(p){
 if(p.id>=8&&!p.basic)return '';
 const bottoms=p.id>=4&&p.id<=6||p.basic&&['Bermuda','Pantalón','Pantalón chino'].includes(p.type);
 return '<details><summary>Guía de tallas</summary><p>Medidas en plano, en cm. '+(bottoms?'Mide la cinturilla de lado a lado y el largo exterior hasta el bajo.':'Mide de axila a axila y del hombro al bajo. '+(p.id===2?'Sube una talla para un corte más suelto.':'Elige tu talla habitual para el corte '+p.fit.toLowerCase()+'.'))+'</p><table><tr><th>Talla</th><th>'+(bottoms?'Cintura':'Ancho')+'</th><th>Largo</th></tr>'+p.sizes.map(s=>'<tr><td>'+s+'</td><td>'+(p.w+(bottoms?2:3)*sizes.indexOf(s))+'</td><td>'+(p.l+(bottoms?1:2)*sizes.indexOf(s))+'</td></tr>').join('')+'</table></details>';
}
function product(id){
 current=id;const p=items[id],single=p.sizes.length===1;
 if(p.art)return mat(p);
 chosen=single?p.sizes[0]:$('[aria-label="Talla"]').value;
 if(!p.sizes.includes(chosen))chosen='';
 const look=outfits.findIndex(ids=>ids.includes(id));
 const views=id<4?['Frente','Espalda','Modelo']:['Prenda','Modelo'];
 const tabs=look<0?'':'<div class="tabs">'+views.map((v,i)=>button('side',v,i?'':'selected',v==='Modelo'?3:i)).join('')+'</div>';
 const choose=single?'':'<b>Elige tu talla</b><div class="sizes">'+p.sizes.map(s=>button('size',s,chosen===s?'selected':'',s)).join('')+'</div>';
 show(`<div class="detail"><article><div id="preview">${photo(id)}</div>${fav(id)}${tabs}</article>
 <div><small>${p.figure?'Roto Vinyl':p.basic?'Essentials':'Drop 01'} · ${id===3?'Edición limitada':p.fit}</small><h2>${p.name}</h2><strong>${p.type} · ${money(p.price)}</strong><p>${p.copy}</p>
 <p>${p.color} · ${p.material}${p.g?' · '+p.g+' g/m²':''}</p>${choose}
 ${button('add','Añadir al carrito '+icon('bag'))}${guide(p)}${fold(faq[0])}${fold(p.care?['Cuidados',p.care]:faq[3])}
 ${look>=0?button('outfit','Ver el conjunto ↗','link',look):''}</div></div>`,'product',true);
 refresh();
}
const line=(p,extra='',size)=>`<div class="line">${button('product',photo(p.id),'',p.id)}<div>${button('product','<strong>'+p.name+'</strong>','',p.id)}<small>${p.color} · ${(p.art&&!size?'Desde ':'')+money(priceFor(p,size))}</small>${extra}</div></div>`;
const shopLink='<a href="#drop" class="cta">Ver colección →</a>';
const total=()=>cart.reduce((sum,c)=>sum+c.qty*priceFor(items[c.id],c.size),0);
const costs=()=>`<p class="row">Subtotal <b>${money(total())}</b></p><p class="row">Envío estándar <b>${total()>=80?'Gratis':'4,95 €'}</b></p><h3 class="row">Total <span>${money(total()+(total()>=80?0:4.95))}</span></h3>`;
function bag(){
 show('<h2>Tu carrito</h2>'+(cart.length?
 `<p>${total()>=80?'Ya tienes envío gratis.':'Te faltan '+money(80-total())+' para tener envío gratis.'}</p>`+cart.map((c,i)=>line(items[c.id],`<b class="cartSize">${c.size}</b><div class="row">${button('minus','−','',i)}${c.qty}${button('plus','+','',i)}${button('remove','Quitar','',i)}</div>`,c.size)).join('')+costs()+button('checkout','Finalizar compra →')+button('close','Seguir comprando','link'):'<p>Tu carrito está vacío.</p>'+shopLink),'cart');
}
function wishlist(){
 show('<h2>Favoritos</h2>'+(saved.length?saved.map(id=>line(items[id],button('fav','Quitar','link',id))).join(''):'<p>Guarda tus favoritos con el corazón de cada ficha.</p>'+shopLink),'saved');
}
function search(){
 show('<h2>Buscar</h2><input type="search" aria-label="Buscar productos" placeholder="Producto, nombre o color"><div id="results"></div>','search');
 const input=$('#content input');input.focus();
 const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 input.oninput=()=>$('#results').innerHTML=items.filter(p=>clean([p.name,p.color,p.type,p.fit,p.copy,p.basic?'Essentials básicos':'',...Object.keys(groups).filter(g=>groups[g].includes(p))].join(' ')).includes(clean(input.value.trim()))).map(p=>line(p)).join('')||'No hay resultados.';
 input.oninput();
}
function checkout(){
 show(`<h2>Entrega</h2><p>Compra de prueba · Usa datos ficticios. Sin pago ni envío real.</p><form id="order" autocomplete="off"><label>Nombre<input required pattern=".*\\S.*"></label><label>Correo<input type="email" required></label><label>Dirección en España peninsular<input required></label><label>Código postal<input required inputmode="numeric" pattern="[0-9]{5}"></label><label>Localidad<input required></label>${costs()}<button class="cta">Revisar pedido →</button></form>${button('cart','Volver al carrito','link')}`,'checkout');
 $('#order').onsubmit=e=>{e.preventDefault();$('#order').hidden=true;$('#content h2').textContent='Revisar pedido';
 $('#order').insertAdjacentHTML('afterend','<section id="review"><p id="address"></p>'+cart.map(c=>'<p>'+c.qty+' × '+items[c.id].name+' · '+c.size+'</p>').join('')+costs()+button('confirm','Simular pago')+button('edit','Editar entrega','link')+'</section>');
 $('#address').textContent=Array.from($('#order').querySelectorAll('input'),el=>el.value).join(' · ');
 modal.scrollTop=0};
}
function contact(){
 show('<h2>Contacto</h2><p>Prepara tu consulta y cópiala para enviarla por el canal de la marca. Esta demo aún no tiene buzón conectado.</p><form id="contact"><label>Correo<input type="email" required></label><label>Asunto<input required></label><label>Mensaje<textarea rows="5" required></textarea></label><button class="cta">Preparar mensaje</button></form>','contact');
 $('#contact').onsubmit=e=>{e.preventDefault();const msg=Array.from(e.target.querySelectorAll('input,textarea'),el=>el.value).join('\n');show('<h2>Tu mensaje</h2><textarea readonly rows="9"></textarea><p>Texto listo para copiar. No se ha enviado.</p>','contact');$('#content textarea').value=msg;$('#content textarea').select()};
}
function commit(){save('cart',cart);refresh();bag()}
function reset(next='Todo'){
 group=next;drawFilters();catalog();
}
function filters(open){$('#filters').hidden=!open;$('.filterBtn').setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>{
 if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close();
 if(e.target.closest('a[href="#drop"]')){reset();modal.close()}
 if(e.target.closest('dialog a'))modal.close();
 const b=e.target.closest('[data-action]');if(!b)return;
 const action=b.dataset.action,id=+b.dataset.id;
 switch(action){
 case 'menu':show('<h2>Tienda</h2><a class="listLink" href="#essentials">Essentials</a><a class="listLink" href="#fondos">Fondos y alfombrillas</a><a class="listLink" href="#pasarela">Calle y pasarela</a><a class="listLink" href="#prendas">Prendas en movimiento</a><a class="listLink" href="#drop">Todo el drop</a>'+Object.keys(groups).slice(1).map(t=>button('category',t,'listLink')).join('')+'<a class="listLink" href="#vinilo">Figuras de vinilo</a><a class="listLink" href="#lookbook">Lookbook</a><a class="listLink" href="#historia">Nosotros</a><a class="listLink" href="#ayuda">Preguntas frecuentes</a>'+button('contact','Contacto','listLink'),'menu');break;
 case 'category':reset(b.textContent);filters(false);modal.close();$('#drop').scrollIntoView();break;
 case 'group':reset(b.textContent);break;
 case 'quick':addProduct(id,b.dataset.size);break;
 case 'street':case 'runway':
 runway=action==='runway';
 $('#pasarela h2').textContent=runway?'Pasarela':'En la calle';
 for(const mode of document.querySelectorAll('.cityModes button'))mode.setAttribute('aria-pressed',mode===b);
 gallery(false);break;
 case 'rewind':case 'advance':moveRail(action==='advance'?1:-1,b.closest('section').querySelector('.campaign'));break;
 case 'outfit':show('<div class="detail outfitDetail">'+shot(id)+'<div><small>'+(id<6?'Drop 01':'Essentials')+'</small><h2>Look 0'+(id<6?id+1:id-5)+'</h2>'+outfits[id].map(n=>line(items[n],quick(items[n]))).join('')+'</div></div>','outfit',true);break;
 case 'filters':filters($('#filters').hidden);break;
 case 'reset':reset(group);break;
 case 'next':case 'prev':changeSlide(action==='next'?1:-1);break;
 case 'close':modal.close();break;
 case 'product':product(id);break;
 case 'search':search();break;
 case 'saved':wishlist();break;
 case 'fav':
 saved=saved.includes(id)?saved.filter(v=>v!==id):[...saved,id];save('saved',saved);refresh();if(view==='saved'&&modal.open)wishlist();break;
 case 'side':$('#preview').innerHTML=id===3?shot(outfits.findIndex(ids=>ids.includes(current)),false):photo(current,id);$('.tabs .selected').classList.remove('selected');b.classList.add('selected');break;
 case 'size':chosen=b.dataset.id;$('.sizes .selected')?.classList.remove('selected');b.classList.add('selected');$('[data-action="add"]').innerHTML='Añadir al carrito '+icon('bag');break;
 case 'cart':bag();break;
 case 'add':{
 if(!chosen){b.textContent='Selecciona tu talla ↑';break}
 addProduct(current,chosen);break;
 }
 case 'plus':case 'minus':case 'remove':
 cart[id].qty+=action==='plus'?1:-1;
 if(action==='remove'||!cart[id].qty)cart.splice(id,1);
 commit();break;
 case 'checkout':checkout();break;
 case 'edit':$('#review').remove();$('#order').hidden=false;$('#content h2').textContent='Entrega';break;
 case 'confirm':cart=[];save('cart',cart);refresh();show('<h2>Prueba completada</h2><p>No se ha realizado ningún cargo ni se ha enviado un pedido.</p>'+shopLink,'success');break;
 case 'contact':contact();break;
 case 'privacy':show('<h2>Privacidad y condiciones</h2><p>Esta tienda funciona en modo de demostración. Las imágenes son propuestas digitales y las condiciones de envío, los precios y las medidas son orientativos.</p><p>Los favoritos, el carrito y la suscripción se guardan en este navegador. Los formularios no transmiten datos. Al borrar los datos locales de la tienda se eliminan también los favoritos y el carrito.</p>'+button('erase','Borrar datos locales'),'privacy');break;
 case 'erase':cart=[];saved=[];['cart','saved','club','theme'].forEach(k=>localStorage.removeItem('bc-'+k));location.reload();break;
 case 'details':show('<h2>Del cuello a la caja</h2><img src="assets/pack.png" alt="Etiqueta tejida, colgante de Roto y bolsa negra"><p>Etiqueta de cuello tejida en negro, tarjeta troquelada de Roto y cordón lima. Cada prenda va envuelta en papel flúor dentro de una bolsa negra mate.</p>'+shopLink,'pack');break;
 }
});
$('#newsletter').onsubmit=e=>{
 e.preventDefault();
 if(save('club',e.target.querySelector('input').value))e.target.innerHTML='<strong>Suscripción de prueba guardada en este navegador.</strong><p>No se enviarán correos. Puedes eliminarla en Privacidad y condiciones.</p>';
 else e.target.querySelector('small').textContent='Activa el almacenamiento local para guardar la suscripción.';
};
