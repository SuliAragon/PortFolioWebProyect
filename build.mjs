import {mkdirSync,writeFileSync,cpSync} from 'node:fs'
import {sites} from './catalog.mjs'
cpSync('public','dist',{recursive:true})
cpSync('public/particulas/vendor/three.min.js','dist/relojes/three.min.js')
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>'
const email='mailto:j.aragonmonzon@gmail.com'
const head=(title,base='')=>`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><link rel="icon" href="${base}favicon.svg"><link rel="stylesheet" href="${base}fonts.css"><link rel="stylesheet" href="${base}style.css">`
const filters=['Todos',...new Set(sites.map(s=>s.category))]
writeFileSync('dist/index.html', head('Jesús Aragón — Portfolio web')+`<body class="archive">
<header><div class="wrap"><a class="identity" href="./"><img src="favicon.svg" alt="">Jesús Aragón</a>
<nav><button id="bio">Sobre mí</button><a class="talk" href="${email}">Hablemos ${arrow}</a></nav></div></header>
<main class="wrap">
<div class="headline"><h1>Portfolio<span>.</span></h1><p>Diseño y desarrollo web<br><span>${sites.length} proyectos, ${sites.length} identidades.</span></p></div>
<div class="toolbar"><div class="filters">${filters.map((f,i)=>`<button aria-pressed="${!i}" data-filter="${f}">${f}</button>`).join('')}</div>
<div class="views"><button aria-label="Cuadrícula" aria-pressed="true"><svg viewBox="0 0 20 20" fill="currentColor"><path d="M2 2h7v7H2zM11 2h7v7h-7zM2 11h7v7H2zM11 11h7v7h-7z"/></svg></button><button aria-label="Lista" aria-pressed="false"><svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="2"><path d="M1 4h18M1 10h18M1 16h18"/></svg></button></div></div>
<section id="projects" aria-label="Proyectos">${sites.map((s,i)=>`<a class="card" data-sector="${s.category}" href="${s.slug}/"><div class="mini" aria-hidden="true"><img loading="lazy" src="previews/${s.slug}.jpg" alt=""></div><div class="caption"><div><h2>${s.name}</h2><p>${s.type}</p></div>${arrow}</div></a>`).join('')}</section>
<footer>© Jesús Aragón <a href="#">Volver arriba ↑</a></footer></main>
<dialog><button aria-label="Cerrar">×</button><h2>Jesús Aragón</h2><p>Soy desarrollador de aplicaciones. En este portfolio exploro cómo cambia una web según el negocio, desde una tienda de streetwear hasta un mapa interactivo de hábitos.</p><p>Son ${sites.length} proyectos de demostración hechos con HTML, CSS y JavaScript.</p><a href="${email}">j.aragonmonzon@gmail.com ↗</a></dialog>
<script src="index.js"></script></body></html>`)
for(const s of sites){
 if(s.static) continue // public/ ya contiene la web completa
 const {default:page}=await import(`./pages/${s.slug}.mjs`)
 const {before,middle,end,css,enhance}=await import(`./chapters/${s.slug}.mjs`)
 const start=page.html.indexOf(before)
 if(start<0) throw new Error('No se encuentra la sección de '+s.slug+' '+before)
 const body=[page.html.slice(0,start), middle,page.html.slice(start),end].join('\n')

 const [bg,ink,a]=s.colors
 const dir='dist/'+s.slug
 mkdirSync(dir,{recursive:true})
 const logo=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="8" fill="#${bg}"/><text x="20" y="30" text-anchor="middle" fill="#${ink}" font-size="30">${s.name[0]}</text></svg>`
 writeFileSync(dir+'/icon.svg',logo)
 writeFileSync(dir+'/index.html', head(s.name+' — '+s.type,'../').replace('../style.css','../base.css').replace('../favicon.svg','icon.svg')+
 `<link rel="stylesheet" href="../chapters.css"><style>body{--paper:#${bg};--ink:#${ink};--accent:#${a}}${page.css}\n${css}</style>
 <body class="${s.slug}" id="inicio"><main>${body}</main>
 <script src="../business.js"></script><script>(function ${page.init.toString()})();(${enhance.toString()})()</script></body></html>`)
}
