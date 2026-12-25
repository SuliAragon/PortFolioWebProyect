import {execFileSync} from 'node:child_process'
import {Script} from 'node:vm'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
import {sites} from './catalog.mjs'

const generated=sites.filter(s=>!s.static)
for(const {slug,modules} of sites.filter(s=>s.static))test(slug+' conserva sus archivos y scripts',()=>{
 const source='public/'+slug+'/', target='dist/'+slug+'/'
 const files=dir=>readdirSync(dir,{recursive:true,withFileTypes:true}).filter(f=>f.isFile()).map(f=>resolve(f.parentPath,f.name).slice(resolve(dir).length+1)).sort()
 assert.deepEqual(files(target),files(source))
 for(const file of files(source))assert(readFileSync(source+file).equals(readFileSync(target+file)),file)
 for(const file of files(target).filter(f=>f.endsWith('.js'))){
   const input=readFileSync(target+file,'utf8')
   if(modules)execFileSync(process.execPath,['--input-type=module','--check'],{input})
   else new Script(input)
 }
})
test('31 proyectos diferentes y un comercio digital',()=>{
  assert.equal(new Set(sites.map(s=>s.slug)).size,31)
  assert.equal(new Set(sites.map(s=>s.type)).size,31)
  assert.equal(sites.filter(s=>s.category==='Digital'&&s.type==='Recursos digitales').length,1)
  const home=readFileSync('dist/index.html','utf8')
  assert.equal(home.match(/class="card"[^>]*href="([^"]+)"/)?.[1],'tayra/')
  for(const s of sites){
    assert(home.includes('href="'+s.slug+'/"'))
    assert(existsSync(s.static?'public/'+s.slug+'/index.html':'pages/'+s.slug+'.mjs'))
  }
})
for(const folder of ['',...sites.map(s=>s.slug)]) {
  test('Enlaces y recursos de /'+folder,()=>{
    const file=resolve('dist',folder,'index.html')
    const html=readFileSync(file,'utf8')
    for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
      if(/^(data:image|mailto:|tel:|https?:)/.test(url)||url==='#')continue
      if(url.startsWith('#'))assert(html.includes('id="'+url.slice(1)+'"'),url)
      else assert(existsSync(resolve(dirname(file),url,url.endsWith('/')?'index.html':'')),url)
    }
  })
}

test('Cada negocio genera una estructura propia y un script válido',()=>{
  const layouts=new Set()
  for(const {slug} of generated){
    const html=readFileSync('dist/'+slug+'/index.html','utf8')
    const main=html.match(/<main>([\s\S]*?)<\/main>/)[1]
    layouts.add([...main.matchAll(/<([a-z0-9]+)/g)].map(m=>m[1]).join('/'))
    assert.equal((main.match(/<h1>/g)||[]).length,1,slug)
    assert(!main.includes('Descargar resumen'))
    const js=html.match(/<script>([\s\S]*?)<\/script>/)[1]
    new Script(js,{filename:slug})
  }
  assert.equal(layouts.size,generated.length)
})
test('Capítulos, accesos internos y controles de cada negocio',()=>{
  for(const {slug} of generated){
    const html=readFileSync('dist/'+slug+'/index.html','utf8')
    assert(!/Todo listo|Guardar copia|class="ticket"|class="chapter checklist"/.test(html),slug)
    assert(html.includes('href="../"'),slug)
    const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
    assert.equal(new Set(ids).size,ids.length,slug)
    for(const [,target] of html.matchAll(/(?:aria-controls|data-target)="([^"]+)"/g))assert(ids.includes(target),slug+' / '+target)
    for(const [,settings] of html.matchAll(/data-load='([^']+)'/g)){
      for(const field of Object.keys(JSON.parse(settings)))assert(ids.includes(field),slug+' / '+field)
    }
    for(const [,script] of html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g))new Script(script,{filename:slug})
  }
})

test('Los cierres y los títulos de sección distinguen a cada negocio',async()=>{
 const endings=new Set(),headings=new Map()
 for(const {slug} of generated){
  const {end}=await import('./chapters/'+slug+'.mjs')
  assert(end.includes('href="../"'),slug)
  endings.add(end.replace(/>[^<]+</g,'><'))
  const main=readFileSync('dist/'+slug+'/index.html','utf8').split('<main>')[1].split('</main>')[0]
  for(const [,title] of main.matchAll(/<h2[^>]*>(.+?)<\/h2>/g)){
   const text=title.replace(/<[^>]+>/g,' ').trim()
   if(!text)continue
   assert(!headings.has(text),slug+' / '+headings.get(text)+' / '+text)
   headings.set(text,slug)
  }
 }
 assert.equal(endings.size,generated.length)
})

test('Minuto incluye las tres coronas y las 36 combinaciones de caja, material y color',()=>{
  for(let shape=0;shape<3;shape++){
    const bands=['','1-','2-'].flatMap(prefix=>[0,1,2,3].map(color=>prefix+shape+color))
    const finishes=[1,2,3].flatMap(color=>['metal'+shape+color,'detalle'+shape+color])
    for(const name of ['corona'+shape,'cap'+shape,...bands,...finishes]){
      const file=readFileSync('dist/relojes/'+name+'.webp')
      assert.equal(file.toString('ascii',8,12),'WEBP',name)
      assert.equal(file.toString('ascii',12,16),'VP8X',name)
      assert.equal(file.readUIntLE(24,3)+1,1200,name)
      assert.equal(file.readUIntLE(27,3)+1,/^(corona|cap|detalle)/.test(name)?1200:2400,name)
    }
  }
})

test('Minuto exporta cinco mallas por caja y dos por correa adicional',()=>{
  new Script(readFileSync('dist/relojes/visor.js','utf8'))
  for(const name of ['caja0','caja1','caja2','correa1','correa2']){
    const buffer=readFileSync('dist/relojes/'+name+'.bin')
    const batches=name.startsWith('caja')?5:2
    let offset=0
    for(let i=0;i<batches;i++){
      const count=buffer.readUInt32LE(offset),size=buffer.readUInt32LE(offset+4)
      assert(count>0 && size>0 && size%3===0)
      offset+=8+count*12
      for(let j=0;j<size;j++,offset+=2)assert(buffer.readUInt16LE(offset)<count)
    }
    assert.equal(offset,buffer.length)
  }
})
