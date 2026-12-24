# CepBütçe mimarisi
Tek kişilik TL bütçesi için beş gereksinim vardır.

| Kod | Kullanıcı işlemi | Kabul ölçütü |
|---|---|---|
| FR-01 | Gelir ve gider kaydet | Tarih, tür, kategori ve pozitif tutar zorunludur. En fazla iki ondalık basamağa izin verilir. |
| FR-02 | Hareketi düzelt veya sil | Düzenlenen kaydın kimliği korunur. Silmeden önce onay alınır. |
| FR-03 | Ay seç ve ara | Sadece seçilen ayın kayıtları görünür. Arama ve tür filtresi birlikte çalışır. |
| FR-04 | Aylık harcama limiti belirle | Aylık gideri limitten çıkar. Aşımda farkı ve uyarıyı göster. |
| FR-05 | Aylık dağılımı incele | Gelir, gider ve net bakiye hesaplanır. Halka grafik giderleri kategori bazında toplar. |

## Bileşenler
Tarayıcı → HTTPS → Worker veya Node.js HTTP sunucusu → HTML, CSS, JS ve izleme uçları.
Tarayıcıdaki app.js → model.js → localStorage. Form verileri sunucuya gönderilmez.
Sunucu her istek için zamanı, yöntemi, bilinen yolu, yanıt kodunu ve süreyi standart çıktıya yazar.
Bulut ve konteyner aynı fetch işleyicisini kullanır. scripts/build.js statik dosyaları Worker modülüne gömer.

## Veri modeli
Bir tarayıcı profilinin bir defteri vardır. Defterde birden çok hareket ve ay başına en çok bir limit bulunur.
* entries[] alanları id (UUID), date (YYYY-MM-DD), kind (in/out), category, title, amount (tam sayı kuruş).
* limits alanı YYYY-MM → pozitif tam sayı kuruş eşlemesidir. Hareketin tarihinin ilk yedi karakteri ilgili limiti belirler.
* Aylık bakiye = gelir − gider. Limitten kalan = limit − gider. Arama yalnızca listeyi etkiler.
* Anahtar cep.v1, kökene ve tarayıcıya özeldir. İlk açılışta örnek kayıtlar yüklenir. Site verisi silinirse değişiklikler kaybolur. Oturum, sunucu yedeği ve cihaz eşitleme yoktur. Paylaşımlı cihazda gerçek finansal veri girmeyin.

## Cloudflare Pages
https://cepbutce-yzm6443.pages.dev/ adresi Direct Upload ile yayımlandı. dist/pages/_routes.json tüm yolları _worker.js modülüne gönderir. İzleme ve sağlık denetimi de aynı Worker üzerinde çalışır. Docker ile çalıştırma, yerel doğrulama içindir.
