# CepBütçe • Kişisel Bütçe ve Harcama Takibi

Kişisel gelir ve giderlerini TL cinsinden izlemek isteyenler için tek kullanıcılı ders projesi. Veriler tarayıcıdaki localStorage içinde kalır. Ekran örnek işlemlerle açılır. Hareketler listesinin altından örnekler kaldırılabilir. Bütçe limiti korunur. Gerçek finansal bilgi veya parola girmeyin.

[Canlı uygulama](https://cepbutce-yzm6443.pages.dev/) · [Kanban](https://cepbutce-yzm6443.pages.dev/kanban) · [İzleme](https://cepbutce-yzm6443.pages.dev/izleme) · [Sağlık](https://cepbutce-yzm6443.pages.dev/health) · [Mimari ve ölçütler](docs/architecture.md) · [İş akışı](.github/workflows/ci.yml)

## Beş temel fonksiyon
1. FR-01 • İşlem ekle ile gelir veya gider, kategori, ad, tarih ve pozitif TL tutarı girin. Binlik ayırıcı kullanmayın.
2. FR-02 • Hareket satırını açarak tutarı düzeltin veya onayla silin.
3. FR-03 • Ay düğmelerini, işlem türünü ve aramayı kullanın. CSV yalnızca seçili kayıtları içerir.
4. FR-04 • Limiti düzenle ile aylık gider sınırını değiştirin. Aşım kırmızı görünür.
5. FR-05 • Aylık net bakiyeyi ve giderlerin kategori dağılımını inceleyin. Liste filtresi aylık toplamları değiştirmez.

## Çalıştırma
Node.js 24 ve npm ile kaynak dizininde aşağıdaki komutları çalıştırın. Dış npm bağımlılığı yoktur.

```sh
npm test
npm start
```

http://localhost:3000 adresini açın. Farklı port için PORT ortam değişkenini ayarlayın. Docker alternatifi için önce çalışan Node sürecini durdurun veya başka host portu seçin.

```sh
docker build -t cepbutce:1.1 .
docker run --name butce -d -p 127.0.0.1:3000:3000 cepbutce:1.1
docker ps
curl http://localhost:3000/health
docker logs --tail 10 butce
```

## Sürüm ve dağıtım
Git geçmişini içeren cepbutce.bundle dosyasından yeni bir çalışma dizini kurmak için aşağıdaki komutlar kullanılabilir. GitHub CLI oturumu ve yeni depo oluşturma yetkisi gerekir. Son iki satır GitHub'a yükler, ilk iki satır yereldir.

```sh
git clone cepbutce.bundle cepbutce
cd cepbutce
git remote rename origin bundle
gh repo create cepbutce-yzm6443 --private --source=. --remote=origin --push
git push origin 'refs/remotes/bundle/feature/*:refs/heads/feature/*'
```

Actions sekmesindeki CepButce akışı push, pull_request veya elle çalıştırmada testleri, Worker paketini, Docker imajını ve HTTP kontrolünü doğrular. Yerel karşılığı npm test, npm run build ve bash scripts/smoke.sh komutlarıdır. .github/workflows/ci.yml yapılandırmadır. Yerel log, uzak Actions çalışmasının yerine geçmez.

Buluttaki sürüm Cloudflare Pages üzerinde Direct Upload ile yayımlandı. npm run build ile dist/pages dizini oluşturulur. Bu dizinin içeriğini _worker.js ve _routes.json arşivin kökünde olacak şekilde ZIP olarak paketleyin. Cloudflare Pages projesine yükleyin ve /health yanıtını kontrol edin. Node sunucusu ve Worker aynı handler.js dosyasını kullanır. Docker bu sürümün ayrı çalıştırma seçeneğidir.
İsteğe bağlı ikinci hedef Render için render.yaml ile Blueprint oluşturun. RENDER_DEPLOY_HOOK değerini GitHub Actions secret, RENDER_URL (sonunda / olmadan) ve RENDER_ENABLED=true değerlerini variables olarak ekleyin. main doğrulaması sonrasında hook çağrılır. Sağlık yanıtı sürüm kimliğini kanıtlamaz, Render Events kaydını da kontrol edin. Gizli hook adresini paylaşmayın.

## İzleme ve proje takibi
/health sürüm ve durum döndürür. /metrics örnek başına istek sayısı, hata, işlem süresi ve son 20 isteği verir. /izleme veriyi okunur biçimde gösterir. Worker örnekleri değiştiğinde sayaçlar farklılaşabilir. /kanban üzerinde kartı açıp durumunu değiştirin, CSV indir ile ayrıntıları saklayın. Yayımlanan pano bir anlık durumdur, kişisel değişiklikler tarayıcıda kalır. Haftalar planı gösterir.
