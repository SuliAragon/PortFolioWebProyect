export const img=(src,alt='',cls='')=>`<img class="${cls}" src="../img/${src}.jpg" alt="${alt}">`
export const faq=(...pairs)=>pairs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')
export const choices=(id,labels)=>`<div class="choices" id="${id}">${labels.split('|').map((x,i)=>`<button type="button" aria-pressed="${!i}">${x}</button>`).join('')}</div>`
export const range=(id,label,min,max,value,step=1)=>`<label>${label} <output for="${id}">${value}</output><input id="${id}" type="range" min="${min}" max="${max}" value="${value}" step="${step}"></label>`
export const action=(text,id='save')=>`<button class="cta" id="${id}">${text}</button>`
export const photo=(name,body)=>`<div class="cover" style="--image:url(../img/${name}.jpg)">${body}</div>`
export const strip=text=>`<div class="strip"><span>${(text+'　 ✳　 ').repeat(8)}</span></div>`
