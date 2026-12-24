import {cents,select,save,summary} from './model.js'
const $=s=>document.querySelector(s)
const money=n=>(n/100).toLocaleString('tr-TR',{style:'currency',currency:'TRY'})
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const local=d=>new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
const today=local(new Date())
let month=today.slice(0,7),editing
const paths={
  in:'M18 6 6 18M6 7v11h11',out:'M6 18 18 6M7 6h11v11',
  Market:'M2 4h3l3 12h11l3-9H6M9 20h1m7 0h1',
  Konut:'M3 11 12 3l9 8v10h-6v-7H9v7H3z',
  Ulaşım:'M5 18V6Q5 3 8 3h8q3 0 3 3v12H5M5 11h14M8 15h1m6 0h1M7 18v3m10-3v3',
  'Yeme içme':'M3 6h14v7a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 7h2a3 3 0 0 1 0 6h-2M3 22h15',
  Fatura:'M5 3h14v18l-4-2-3 2-3-2-4 2zM9 8h6M9 12h4',
  Maaş:'M3 7h18v13H3zM9 7V4h6v3M3 12q9 4 18 0M12 13v3'
}
const colors={Konut:'#18846c',Market:'#91ce5f',Ulaşım:'#6a8deb','Yeme içme':'#f3ac4c',Fatura:'#aa86d9',Diğer:'#ea7f7c',Maaş:'#18846c','Ek gelir':'#18846c'}
const icon=k=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[k]||'M4 5h16v14H4zM4 10h16M8 15h2')+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
$('.waves').innerHTML='<svg viewBox="0 0 400 172" preserveAspectRatio="none">'+Array.from({length:24},(_,i)=>'<path d="M'+(116+i*6)+' 190 Q 248 '+(120+i*3)+' 302 '+(111+i*2)+' T 428 '+(-40+i*6)+'" stroke="#c4ff7b" stroke-opacity=".42" fill="none"/>').join('')+'</svg>'
function seed(){
  const samples=[['Haftalık alışveriş','Market',1250],['Kahve molası','Yeme içme',180],['İstanbulkart','Ulaşım',750],['Serbest çalışma','Ek gelir',3500],['Elektrik faturası','Fatura',620],['Ev kirası','Konut',12500],['Maaş ödemesi','Maaş',32000]]
  return {limits:{[month]:2200000},entries:samples.map(([title,category,value],i)=>({
    id:crypto.randomUUID(),title,category,amount:value*100,kind:[3,6].includes(i)?'in':'out',
    date:month+'-'+String(Math.max(1,+today.slice(-2)-i*3)).padStart(2,'0'),demo:true}))}
}
let db=JSON.parse(localStorage.getItem('cep.v1'))||seed()
function persist(){localStorage.setItem('cep.v1',JSON.stringify(db))}
const visible=()=>select(db.entries,month,$('#q').value,$('#filter').value)
function list(){
  const rows=visible()
  $('#rows').innerHTML=rows.map(e=>'<button class="tx"><i class="ico" style="color:#234743;background:'+colors[e.category]+'32">'+icon(e.category)+'</i><span>'+esc(e.title)+'<small>'+e.category+' · '+new Date(e.date+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'short'})+'</small></span><b class="'+(e.kind==='in'?'gain':'')+'">'+(e.kind==='in'?'+':'−')+money(e.amount)+'</b><em>›</em></button>').join('')||'<p class="empty">Bu seçimde işlem yok.</p>'
  document.querySelectorAll('.tx').forEach((el,i)=>el.onclick=()=>openForm(rows[i]))
  $('#export').disabled=!rows.length
}
function render(){
  const rows=select(db.entries,month),limit=db.limits[month],s=summary(rows,limit)
  $('#period').textContent=new Date(month+'-01T12:00').toLocaleDateString('tr-TR',{year:'numeric',month:'long'})
  for(const k of ['income','expense','balance']) $('#'+k).textContent=money(s[k])
  for(const k of ['in','out']) $('#'+k+'s').textContent=rows.filter(x=>x.kind===k).length+' işlem'
  $('#spent').textContent=money(s.expense)
  $('#cap').textContent=limit?'/ '+money(limit):'Limit yok'
  $('#set').textContent=limit?'Limiti düzenle':'Limit belirle'
  const pct=limit?Math.round(100*s.expense/limit):0
  $('#bar').style.width=Math.min(100,pct)+'%'
  $('#bar').style.background=s.left<0?'#cc5139':''
  $('#note').innerHTML=limit?'<span class="'+(s.left<0?'loss':'')+'">'+money(Math.abs(s.left))+(s.left<0?' aşıldı':' kaldı')+'</span><strong>%'+pct+'</strong>':'Bu ay için harcama sınırı belirleyin.'
  let start=0
  const arcs=s.groups.map(([k,v])=>{const from=start;start+=v/s.expense*360;return colors[k]+' '+from+'deg '+start+'deg'})
  $('#chart').style.background=arcs.length?'conic-gradient('+arcs.join(',')+')':'#edf3ef'
  $('#chart').innerHTML='<div><small>Toplam gider</small><strong>'+money(s.expense)+'</strong></div>'
  $('#legend').innerHTML=s.groups.map(([k,v])=>'<div class="key"><i style="background:'+colors[k]+'"></i>'+k+'<strong>'+money(v)+'</strong><small>%'+Math.round(v/s.expense*100)+'</small></div>').join('')
  $('#clear').hidden=!db.entries.some(e=>e.demo)
  list()
}
function change(m){month=m;$('#q').value='';$('#filter').value='';render()}
for(const [id,offset] of [['prev',-1],['next',1]]) $('#'+id).onclick=()=>{
  const d=new Date(month+'-01T12:00');d.setMonth(d.getMonth()+offset)
  if(d.getFullYear()>=1900&&d.getFullYear()<=2100) change(local(d).slice(0,7))
}
$('#q').oninput=list;$('#filter').onchange=list
function categories(){
  const cats=$('#kind').value==='in'?['Maaş','Ek gelir','Diğer']:Object.keys(colors).slice(0,6)
  $('#cat').replaceChildren(...cats.map(c=>new Option(c,c)))
}
$('#kind').onchange=categories
function openForm(e){
  editing=e?.id;$('#heading').textContent=e?'İşlemi düzenle':'İşlem ekle';$('#del').hidden=!e
  $('#kind').value=e?.kind||'out';categories();$('#cat').value=e?.category||'Market'
  $('#title').value=e?.title||'';$('#amount').value=e?String(e.amount/100).replace('.',','):''
  $('#day').value=e?.date||(month===today.slice(0,7)?today:month+'-01')
  $('#form p').textContent='';$('#edit').showModal()
}
$('#add').onclick=()=>openForm()
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
$('#form').onsubmit=event=>{
  event.preventDefault()
  try{
    const e={id:editing||crypto.randomUUID(),title:$('#title').value.trim(),amount:cents($('#amount').value),category:$('#cat').value,kind:$('#kind').value,date:$('#day').value}
    db.entries=save(db.entries,e);persist();change(e.date.slice(0,7));$('#edit').close()
  }catch(err){$('#form p').textContent=err.message}
}
$('#del').onclick=()=>{if(confirm('Bu işlem silinsin mi?')){db.entries=db.entries.filter(e=>e.id!==editing);persist();render();$('#edit').close()}}
$('#clear').onclick=()=>{if(confirm('Örnek hareketler kaldırılsın mı? Kendi işlemleriniz ve limitler korunur.')){db.entries=db.entries.filter(e=>!e.demo);persist();render()}}
$('#set').onclick=()=>{
  $('#limitlabel').textContent=$('#period').textContent+' limiti (TL)'
  $('#limit').value=db.limits[month]?db.limits[month]/100:'';$('#limitform p').textContent='';$('#budget').showModal()
}
$('#limitform').onsubmit=event=>{
  event.preventDefault()
  try{db.limits[month]=cents($('#limit').value);persist();render();$('#budget').close()}
  catch(err){$('#limitform p').textContent=err.message}
}
$('#export').onclick=()=>{
  const quote=x=>'"'+String(x).replace(/^(\s*[=+@-])/,"'$1").replaceAll('"','""')+'"'
  const data=[['Tarih','Ad','Kategori','Tür','TL'],...visible().map(e=>[e.date,e.title,e.category,e.kind==='in'?'Gelir':'Gider',(e.amount/100).toFixed(2).replace('.',',')])]
  const a=document.createElement('a');a.download=month+'.csv'
  a.href=URL.createObjectURL(new Blob(['\uFEFF'+data.map(r=>r.map(quote).join(';')).join('\r\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
persist();render()
