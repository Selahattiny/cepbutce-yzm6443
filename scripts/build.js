import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {files} from '../assets.js'
mkdirSync('dist/server',{recursive:true})
writeFileSync('dist/server/index.js',readFileSync('handler.js','utf8').replace('export function','function')+
  '\nconst handle=createHandler('+JSON.stringify(files)+');\nexport default {fetch(request){return handle(request)}};\n')

// Pages Direct Upload expects the Worker and routes at the root of the archive.
mkdirSync('dist/pages',{recursive:true})
for(const [path,body] of Object.entries(files))writeFileSync('dist/pages'+path,body)
writeFileSync('dist/pages/_worker.js',readFileSync('dist/server/index.js'))
writeFileSync('dist/pages/_routes.json',JSON.stringify({version:1,include:['/*'],exclude:[]}))
