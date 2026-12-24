// This module uses the Web Fetch API in both Node and the cloud Worker.
export function createHandler(files) {
  const logs=[];let started
  let count=0,errors=0,total=0
  return function handle(request){
    const start=Date.now(), path=new URL(request.url).pathname
    started ??= start
    const route=({'/':'/index.html','/kanban':'/kanban.html','/izleme':'/izleme.html','/devops':'/devops.html'})[path]||path
    const method=['GET','HEAD'].includes(request.method)?request.method:'OTHER'
    let status=200,body,type='application/json'
    if(method==='OTHER'){status=405;body='{}'}
    else if(path==='/health')body=JSON.stringify({status:'ok',service:'cepbutce',version:'1.0.0'})
    else if(path==='/metrics')body=JSON.stringify({requests:count,errors,averageMs:count?+(total/count).toFixed(2):0,uptimeSeconds:Math.floor((start-started)/1000),logs})
    else if(Object.hasOwn(files,route)){
      body=files[route];type=({'js':'text/javascript','css':'text/css','html':'text/html','csv':'text/csv'})[route.split('.').pop()]||type
    }else{status=404;body='{"error":"Bulunamadı"}'}
    const res=new Response(method==='HEAD'?null:body,{status,headers:{
      'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',
      'Content-Security-Policy':"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"
    }})
    const ms=Date.now()-start
    count++;total+=ms;if(status>=400)errors++
    const log={time:new Date().toISOString(),method,path:status===200?path:'other',status,ms}
    logs.unshift(log);if(logs.length>20)logs.pop()
    console.log(JSON.stringify(log))
    return res
  }
}
