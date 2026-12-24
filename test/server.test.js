import {createHandler} from '../handler.js'
import {files} from '../assets.js'
import test from 'node:test'
import assert from 'node:assert/strict'
const handle=createHandler(files)
const get=path=>handle(new Request('https://localhost'+path))
test('Sağlık kontrolü HTTP 200 ve ok döner',async()=>{
  const res=get('/health');assert.equal(res.status,200);assert.equal((await res.json()).status,'ok')
})
test('Bilinmeyen adres 404 döner ve sorgu bilgileri loga yazılmaz',async()=>{
  assert.equal(get('/secret?name=test').status,404)
  const m=await get('/metrics').json()
  assert.ok(m.errors>=1);assert.ok(!JSON.stringify(m).includes('secret'))
})
test('Uygulama, Kanban ve izleme sayfaları açılır',()=>{
  for(const path of ['/','/kanban','/izleme']) assert.equal(get(path).status,200)
})
