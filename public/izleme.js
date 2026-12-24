const $=s=>document.querySelector(s)
async function refresh(){
  try{
    const r=await fetch('/health'),h=await r.json()
    $('#health').textContent='HTTP '+r.status+' · '+h.status
    $('#time').textContent=new Date().toLocaleTimeString('tr-TR')+' · '+h.service
    const m=await (await fetch('/metrics')).json()
    $('#count').textContent=m.requests;$('#errors').textContent=m.errors+' hata (4xx / 5xx)'
    $('#ms').textContent=m.averageMs.toLocaleString('tr-TR')+' ms'
    $('#uptime').textContent=m.uptimeSeconds+' sn önce ilk istek alındı'
    $('tbody').replaceChildren(...m.logs.map(l=>{
      const tr=document.createElement('tr')
      for(const value of [new Date(l.time).toLocaleTimeString('tr-TR'),l.method,l.path,l.status,l.ms+' ms']){
        const td=tr.insertCell();td.textContent=value
        if(value===200)td.className='gain'
      }
      return tr
    }))
  }catch{$('#health').textContent='Erişilemedi'}
}
$('#refresh').onclick=refresh;refresh()
