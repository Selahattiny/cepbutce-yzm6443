export function cents(input) {
  const s=String(input).trim().replace(',','.')
  if(!/^\d{1,9}(\.\d{1,2})?$/.test(s)) throw Error('Örnek tutar 1250,50. Binlik ayırıcı kullanmayın.')
  const [l,r='']=s.split('.')
  const n=Number(l)*100+Number(r.padEnd(2,'0'))
  if(n===0) throw Error('Tutar sıfırdan büyük olmalı.')
  return n
}
export function save(entries,item) {
  if(!item.title.trim() || !item.category || !['in','out'].includes(item.kind) ||
     !/^\d{4}-\d\d-\d\d$/.test(item.date) || !Number.isFinite(Date.parse(item.date)) ||
     new Date(item.date).toISOString().slice(0,10)!==item.date ||
     !Number.isSafeInteger(item.amount) || item.amount<=0) throw Error('İşlem bilgilerini kontrol edin.')
  return [item,...entries.filter(e=>e.id!==item.id)]
}
export function select(entries,month,query='',kind='') {
  const lower=s=>s.toLocaleLowerCase('tr-TR')
  return entries.filter(e=>e.date.startsWith(month+'-') && (!kind||kind===e.kind)
    &&lower(e.title+' '+e.category).includes(lower(query.trim()))).sort((a,b)=>b.date.localeCompare(a.date))
}
export function summary(rows,limit=0) {
  let income=0,expense=0
  const groups=new Map()
  for(const e of rows) {
    if(e.kind==='in') income+=e.amount
    else {
      expense+=e.amount
      groups.set(e.category,(groups.get(e.category)||0)+e.amount)
    }
  }
  return {income,expense,balance:income-expense,left:limit?limit-expense:null,
    groups:[...groups].sort((a,b)=>b[1]-a[1])}
}
