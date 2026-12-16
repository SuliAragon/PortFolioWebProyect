import './build.mjs'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname,resolve,sep} from 'node:path'
const mime={'.woff2':'font/woff2','.webp':'image/webp','.pdf':'application/pdf','.md':'text/markdown; charset=utf-8','.html':'text/html; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.ttf':'font/ttf','.txt':'text/plain; charset=utf-8'}
const port=Number(process.env.PORT||4321)
createServer(async(req,res)=>{
  try{
    let path=new URL(req.url,'http://localhost').pathname
    if(!extname(path)&&!path.endsWith('/')){
      res.writeHead(301,{Location:'/'+path.replace(/^\/+/, '')+'/'}).end()
      return
    }
    if(path.endsWith('/'))path+='index.html'
    const file=resolve('dist','.'+path)
    if(!file.startsWith(resolve('dist')+sep))throw Error()
    const bytes=await readFile(file)
    res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'}).end(bytes)
  }catch{res.writeHead(404).end('404')}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))
