(()=>{
 const theme=document.querySelector('#theme');
 function apply(dark){
   document.documentElement.classList.toggle('dark',dark);
   theme.textContent=dark?'☀':'☾';
   theme.setAttribute('aria-pressed',String(dark));
   theme.title=dark?'Activar modo claro':'Activar modo oscuro';
 }
 apply(load('theme',false));
 theme.onclick=()=>{const dark=!document.documentElement.classList.contains('dark');apply(dark);save('theme',dark)};
 const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
     entry.target.classList.add('arrive');observer.unobserve(entry.target);
   }
 },{rootMargin:'0px 0px -3% 0px'});
 document.querySelectorAll('.block h2,.block .grid article,#feature .featureInfo,#historia>*,.looks button,#walls article,.campaign,.hangerStage').forEach(el=>observer.observe(el));
})();

// En file:// los enlaces a PNG pueden abrir una pestaña en vez de descargarse.
if(location.protocol==='file:'){
 document.querySelectorAll('.downloads a').forEach(link=>{
   const name=link.getAttribute('href').split('/').pop();
   link.download='BLACK-CAT-'+name;
   link.onclick=e=>{
     e.preventDefault();
     if(link.dataset.loading)return;
     link.dataset.loading='1';
     const script=document.createElement('script');
     script.src='assets/'+name+'.js';
     script.onload=()=>{
       const a=document.createElement('a');
       a.download=link.download;a.href=window.wallData[name];a.click();
       delete link.dataset.loading;delete window.wallData[name];script.remove();
     };
     script.onerror=()=>{delete link.dataset.loading;location.href=link.href};
     document.head.append(script);
   };
 });
}
