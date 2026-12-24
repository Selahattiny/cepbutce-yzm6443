import test from 'node:test'
import assert from 'node:assert/strict'
import {cents,save,summary,select} from '../public/model.js'
const item={id:1,kind:'out',title:'İstanbulkart',category:'Ulaşım',date:'2026-03-04',amount:12500}
const rows=[item,{...item,id:2,amount:7500},{...item,id:3,kind:'in',amount:50000}]
test('FR-01: virgüllü TL tutarı kuruşa dönüşür',()=>assert.equal(cents('12,30'),1230))
test('FR-01: negatif, sıfır, fazla basamak ve metin reddedilir',()=>{
  for(const x of ['-2','0','1.001','abc','1e4']) assert.throws(()=>cents(x))
})
test('FR-01: geçersiz takvim günü reddedilir',()=>assert.throws(()=>save([],{...item,date:'2026-02-30'})))
test('FR-02: güncelleme kayıt sayısını artırmaz',()=>assert.equal(save(rows,{...item,title:'Metro'}).length,3))
test('FR-03: ay, Türkçe arama ve tür birlikte uygulanır',()=>{
  assert.equal(select(rows,'2026-03','istanbul','out').length,2)
  assert.equal(select(rows,'2026-02').length,0)
})
test('FR-04: 150 TL limitte 50 TL aşım',()=>assert.equal(summary(rows,15000).left,-5000))
test('FR-05: gelir dağılıma girmez, bakiye 300 TL',()=>{
  assert.deepEqual(summary(rows),{income:50000,expense:20000,balance:30000,left:null,groups:[['Ulaşım',20000]]})
})
test('FR-05: boş ayda bakiye sıfırdır',()=>assert.equal(summary([]).balance,0))
