import {createServer} from 'node:http'
import {files} from './assets.js'
import {createHandler} from './handler.js'
const handle=createHandler(files)
const port=Number(process.env.PORT||3000)
createServer(async(req,res)=>{
  try {
    const response=handle(new Request('http://local'+req.url,{method:req.method}))
    res.writeHead(response.status,Object.fromEntries(response.headers))
    res.end(Buffer.from(await response.arrayBuffer()))
  } catch {res.writeHead(400);res.end()}
}).listen(port,'0.0.0.0',()=>console.log('CepBütçe port '+port))
