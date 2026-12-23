(()=>{
 // Contornos en las coordenadas originales de cada foto de estudio.
 const hood='M236 34Q248 21 315 20Q382 21 394 34L422 92L420 99Q451 110 462 136L491 198Q531 306 557 425Q568 493 550 546L539 558L535 588L494 588L487 553L468 517L457 555L442 588Q312 576 182 588L169 555L155 508Q148 539 136 554L128 588L87 588L81 555Q56 535 63 459Q70 370 138 194L164 136Q175 112 211 99L209 91Z';
 const cuts=[
 [0,24,251,380,hood],
 [3,17,251,380,'M229 32Q240 14 315 14Q388 14 397 33L421 89L418 93Q450 104 460 124L486 181Q532 293 560 450Q565 537 542 547L530 582L488 582L481 548L463 518L454 548L440 582Q315 569 183 582L171 549L158 514L139 549L134 581L92 581L85 549Q61 536 62 450Q89 300 138 181L166 124Q174 105 205 93L206 85Z'],
 [7,26,268,355,'M267 25H354L383 58Q425 77 447 102L498 181Q546 278 577 434Q577 496 544 543L535 583H487L479 539L469 504L458 512L445 555Q313 549 178 555L164 513L154 505L141 541L137 581L89 583L79 544Q45 491 45 434Q73 289 126 181L176 104Q194 82 243 58Z'],
 [1,54,257,368,'M253 52Q314 64 371 52L451 91Q471 104 495 160L562 289L458 352L462 576Q318 570 157 576L163 351L59 289L128 159Q151 108 171 95Z'],
 [4,23,252,385,'M244 22Q312 26 390 22L401 47Q431 93 446 209L458 249L454 252L466 329L461 332Q484 520 484 596Q407 614 327 599L318 228L305 599Q227 615 147 596Q153 491 173 332L167 329L182 251L177 249L190 207Q210 78 235 43Z'],
 [2,41,261,369,'M259 39Q316 54 369 39L451 84Q476 105 488 130Q535 255 561 455Q567 510 546 540L539 583L494 583L486 546L462 491L443 566H177L158 491L134 544L124 582L82 582L75 540Q55 520 61 445Q88 248 140 130Q151 104 173 87Z'],
 [5,23,243,383,'M224 22Q309 29 400 22Q470 263 494 515L479 596Q415 614 329 597L312 221L295 597Q220 610 144 597Q124 558 130 491Q159 220 224 22Z'],
 [6,69,219,407,'M192 65Q311 82 438 65Q516 263 564 522Q455 560 334 570L313 396L292 570Q174 558 61 522Q114 257 192 65Z']
 ];
 const rack=document.querySelector('.rack'),stage=rack.parentElement,names=stage.querySelector('.names');
 const [prev,pause,next]=document.querySelectorAll('.rackBar button');
 const quiet=matchMedia('(prefers-reduced-motion: reduce)');
 const peg=x=>'<g transform="translate('+x+' 0)"><rect x="-8" y="-25" width="16" height="66" rx="6" fill="#141414"/><path d="M0 17V36" stroke="#666" stroke-width="2"/><rect x="-10" y="10" width="20" height="5" rx="2" fill="#baff00"/></g>';
 rack.innerHTML=cuts.map(([id,y,a,b,path])=>{
   const dx=-(id%2)*627,dy=-Math.floor(id%4/2)*627;
   return `<button data-action="product" data-id="${id}" aria-label="Ver ${items[id].name}"><svg class="piece" aria-hidden="true" viewBox="0 0 627 627"><defs><clipPath id="cut${id}"><path d="${path}"/></clipPath></defs><g transform="translate(0 ${-y})" clip-path="url(#cut${id})"><image width="1254" height="1254" x="${dx}" y="${dy}" href="assets/${id<4?'shop':'bottoms'}.png"/></g>${peg(a)+peg(b)}</svg></button>`;
 }).join('');
 const pieces=Array.from(rack.children);
 names.textContent=(cuts.map(([id])=>items[id].name).join(' • ')+' • ').repeat(3);
 let pos=innerWidth > 700 ? 0.5 : 0,goal=null,held=null,moved=false,hover=false,inView=false,playing=!quiet.matches;
 let last=0,frame=0,width,step,depth,period;
 function draw(){
   const n=pieces.length;
   pieces.forEach((piece,i)=>{
     const x=width/2+(((i-pos)*step+width/2+step/2)%(step*n)+step*n)%(step*n)-width/2-step/2;
     const slope=4*depth/width*(1-2*x/width);
     const y=4*depth*x/width*(1-x/width);
     piece.style.transform='translate3d('+(x-step/2)+'px,'+y+'px,0) rotate('+Math.atan(slope)+'rad)';
   });
   names.style.transform='translate('+((pos*step*.32%period+period)%period-period)+'px,-50%)';
 }
 function resize(){
   width=rack.clientWidth;step=pieces[0].offsetWidth;depth=stage.querySelector('.rope').getBoundingClientRect().height;
   period=names.getBoundingClientRect().width/3;
   draw();
 }
 function tick(t){
   frame=0;
   if(!inView||held||document.querySelector('dialog[open]'))return;
   const dt=Math.min(50,t-last);last=t;
   if(goal!==null){
     pos+=(goal-pos)*(1-Math.exp(-dt/105));
     if(Math.abs(goal-pos)<.001||quiet.matches){pos=goal;goal=null}
   }else if(playing&&!hover&&!rack.matches(':focus-within'))pos+=dt/8700;
   else return;
   draw();start();
 }
 function start(){if(!frame&&inView)frame=requestAnimationFrame(tick)}
 function toggle(){
   pause.setAttribute('aria-label',playing?'Pausar pasarela':'Reproducir pasarela');
   pause.innerHTML='<svg viewBox="0 0 20 20"><path d="'+(playing?'M4 3h4v14H4zM12 3h4v14h-4z':'M4 2l14 8-14 8z')+'"/></svg>';
   start();
 }
 pause.onclick=()=>{playing=!playing;toggle()};
 function shift(dir){goal=(dir>0?Math.floor((goal??pos)+.001):Math.ceil((goal??pos)-.001))+dir;start()}
 prev.onclick=()=>shift(-1);next.onclick=()=>shift(1);
 rack.onpointerenter=e=>{hover=e.pointerType==='mouse'};
 rack.onpointerleave=()=>{hover=false;start()};
 rack.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   held={x:e.clientX,origin:pos};moved=false;goal=null;
   if(e.pointerType==='mouse')e.preventDefault();
 };
 rack.onpointermove=e=>{
   if(!held||!e.isPrimary)return;
   const dx=e.clientX-held.x;
   if(Math.abs(dx)>6&&!moved){moved=true;rack.setPointerCapture(e.pointerId)}
   if(moved){pos=held.origin-dx/step;draw()}
 };
 function release(){if(!held)return;held=null;if(moved)goal=Math.round(pos);start()}
 window.addEventListener('pointerup',release);
 rack.onpointercancel=release;
 rack.addEventListener('click',e=>{if(moved&&e.detail){e.stopPropagation();e.preventDefault()}},true);
 rack.onfocusin=e=>{
   if(!e.target.matches(':focus-visible'))return;
   const index=pieces.indexOf(e.target);
   pos=index+Math.round((pos-index)/pieces.length)*pieces.length;goal=null;draw();
 };
 rack.onfocusout=start;
 document.querySelector('dialog').addEventListener('close',start);
 new ResizeObserver(resize).observe(stage);
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;start()}).observe(stage);
 resize();document.fonts.ready.then(resize);toggle();
})();
