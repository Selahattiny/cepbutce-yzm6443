import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {files} from '../assets.js'
mkdirSync('dist/server',{recursive:true})
writeFileSync('dist/server/index.js',readFileSync('handler.js','utf8').replace('export function','function')+
  '\nconst handle=createHandler('+JSON.stringify(files)+');\nexport default {fetch(request){return handle(request)}};\n')
