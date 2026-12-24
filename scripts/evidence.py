"""Build a public snapshot from reviewed evidence, without tokens or identity metadata."""
from pathlib import Path
from html import escape
import sys
e=Path(sys.argv[1])
head=Path('public/izleme.html').read_text().split('<main>')[0].replace('class="active" ','').replace('href="/devops"','class="active" href="/devops"').replace('· İzleme','· DevOps')
docker=(e/'docker.txt').read_text().splitlines()
tests=(e/'testler.txt').read_text().splitlines()
flow=Path('.github/workflows/ci.yml').read_text()
parts=[
('git','Git geçmişi','git log --oneline --graph --decorate --all',(e/'git.txt').read_text()),
('test','Otomatik testler','npm test','\n'.join(x for x in tests if x.startswith(('✔','ℹ')))),
('ci','CI/CD yapılandırması','GitHub Actions · Uzak çalışma kaydı bekleniyor. Test, paket ve Docker adımları yerelde doğrulandı.',flow),
('docker','Docker','docker build · docker ps · /health · docker logs','\n'.join(x for x in docker if 'writing image' in x or 'naming to' in x or 'healthy' in x or x.startswith(('HTTP/1.1','CONTAINER','{"status"')))+'\n'+'\n'.join(docker[-4:])),
]
s=head+'''<style>.tools a{padding:8px 15px;background:white;border-radius:8px;border:1px solid #dde6e3}pre{font:15px/1.65 monospace;overflow-wrap:anywhere;white-space:pre-wrap;background:#102f30;color:#def9df;border-radius:12px;padding:18px}article{scroll-margin:20px}</style><main><section class="top"><h1>Teknik kanıtlar</h1><div class="tools">'''+''.join('<a href="#'+k+'">'+label+'</a>' for k,label,_,_ in parts)+'''</div></section><p class="muted">Doğrulama sırasında alınan çıktılar · Canlı sunucu verileri için İzleme sekmesini açın.</p>'''
for k,label,cmd,out in parts:
 s+='<article id="'+k+'" class="log"><h2>'+label+'</h2><p>'+escape(cmd)+'</p><pre>'+escape(out)+'</pre></article>'
Path('public/devops.html').write_text(s+'</main></html>')
