import {readdirSync,readFileSync} from 'node:fs'
export const files=Object.fromEntries(readdirSync('public').map(name=>['/'+name,readFileSync('public/'+name,'utf8')]))
