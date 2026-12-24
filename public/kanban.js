import {tasks} from './cards.js'
const $=s=>document.querySelector(s), states=['To Do','In Progress','Done']
let changes=JSON.parse(localStorage.getItem('board.v1')||'{}')
const status=i=>changes[i]||tasks[i][7]||'Done'
for(let i=1;i<=8;i++)$('#week').add(new Option(i+'. hafta',i))
function draw(){
  $('.cols').innerHTML=states.map(state=>{
    const ids=tasks.map((_,i)=>i).filter(i=>status(i)===state&&(!$('#status').value||$('#status').value===state)&&(!$('#week').value||tasks[i][0]==$('#week').value))
    return '<div class="col"><h2>'+state+'<span>'+ids.length+'</span></h2>'+ids.map(i=>{
      const [week,tag,title,description,c1,c2,evidence]=tasks[i]
      return '<details><summary><small>#'+(i+1)+' · '+tag+' · '+week+'. hafta</small>'+title+'</summary><p>'+description+'</p><p><b>Kabul ölçütleri</b><br>1. '+c1+'<br>2. '+c2+'</p><p><b>Kanıt / durum</b><br>'+evidence+'</p><select aria-label="Durum" data-id="'+i+'">'+states.map(s=>'<option '+(s===state?'selected':'')+'>'+s+'</option>').join('')+'</select></details>'
    }).join('')+'</div>'
  }).join('')
  document.querySelectorAll('[data-id]').forEach(el=>el.onchange=()=>{
    changes[el.dataset.id]=el.value;localStorage.setItem('board.v1',JSON.stringify(changes));draw()
  })
}
$('#reset').onclick=()=>{if(confirm('Kartlar yayımlanan duruma dönsün mü?')){changes={};localStorage.removeItem('board.v1');draw()}}
$('#status').onchange=$('#week').onchange=draw
$('#download').onclick=()=>{
  const rows=[['ID','Hafta','Etiket','Başlık','Description','Acceptance Criteria 1','Acceptance Criteria 2','Evidence','Durum'],...tasks.map((t,i)=>[i+1,...t.slice(0,7),status(i)])]
  const a=document.createElement('a');a.download='Kanban.csv'
  a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
draw()
