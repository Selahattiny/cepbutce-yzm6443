// Plan haftası, iş akışı, görev, açıklama, iki kabul ölçütü, kanıt, durum
export const tasks=[
[1,'Yazılım','Gereksinimleri belirle','Bireysel defterin kapsamını belirle.','Beş işlev ayrı kodlanır.','Her işlevin kabul ölçütü vardır.','docs/architecture.md · FR-01–05'],
[1,'Git','Depoyu kur ve dalları birleştir','Özellikleri ayrı dallarda geliştir.','En az iki özellik dalı vardır.','Birleştirme kayıtları saklanır.','git.txt · 61dbb26, 5017b03'],
[2,'Yazılım','Veri modelini tasarla','Hareket ve limit arasındaki ilişkiyi tanımla.','Para tam sayı kuruş olarak saklanır.','Ay anahtarı limiti belirler.','docs/architecture.md · public/model.js'],
[2,'Yazılım','Gelir ve gider ekle','Tutar ve tarih kontrollü form oluştur.','Her iki tür kaydedilir.','Negatif tutar reddedilir.','FR-01 · testler.txt · tarayici.txt'],
[3,'Yazılım','İşlem düzenle ve sil','Seçilen hareketi güncelle veya kaldır.','Düzenleme kaydı çoğaltmaz.','Silme onay gerektirir.','FR-02 · tarayici.txt'],
[3,'Yazılım','Listeyi filtrele','Ay ve türe göre seçim ile Türkçe arama ekle.','Başka ay görünmez.','Arama ve tür birlikte çalışır.','FR-03 · testler.txt'],
[4,'Yazılım','Bütçe aşımını göster','Ay için bir harcama limiti tanımla.','Kalan tutar doğru hesaplanır.','Aşım görünür.','FR-04 · testler.txt · tarayici.txt'],
[4,'Yazılım','Kategori grafiğini oluştur','Giderleri kategori bazında grupla.','Gelir grafiğe girmez.','Bakiye gelirden gider çıkarılarak bulunur.','FR-05 · uygulama.png · testler.txt'],
[5,'Test','Birim testlerini çalıştır','Hesaplama ve hatalı girişleri sına.','En az üç birim testi çalışır.','Testlerde hata yoktur.','test/model.test.js · testler.txt'],
[5,'Yazılım','Ekranları ve kayıtları doğrula','Formu, saklamayı ve mobil görünümü sınayıp hataları gider.','Yenilemede kayıt kalır.','Telefon genişliğinde yatay taşma olmaz.','tarayici.txt · mobil.png'],
[6,'DevOps','CI/CD akışını yapılandır','GitHub Actions işlerini tanımla ve adımlarını yerelde dene.','Test ve Docker doğrulaması çalışır.','Dağıtım doğrulamaya bağlıdır.','.github/workflows/ci.yml · yerel-akis.txt'],
[6,'Docker','Konteyneri çalıştır','Node tabanlı imajı oluştur ve başlat.','İmaj başarıyla oluşur.','Çalışan konteyner healthy durumuna geçer.','docker.txt · Dockerfile'],
[7,'Cloud','Bulut sürümünü yayımla','Worker paketini buluta dağıt.','Sürüm kimliği alınır.','Canlı adres oluşur.','bulut.json · Project_Links.txt','In Progress'],
[7,'Cloud','İzleme ve logları doğrula','Sağlık ve metrik uçlarını çalıştır.','Sağlık kontrolü HTTP 200 döner.','İstekler logda görünür.','izleme.png · docker.txt'],
[8,'Doküman','Kurulumu ve mimariyi belgele','Yerel kurulum ve dağıtım adımlarını yaz.','README çalıştırma komutlarını içerir.','Mimari belgesi veri modelini içerir.','README.md · docs/architecture.md','In Progress'],
[8,'DevOps','GitHub Actions çalışmasını doğrula','Uzak depoda iş akışını çalıştır ve bağlantısını kaydet.','Uzak depo açılır.','Yeşil çalışmanın URL’si kaydedilir.','GitHub bağlantısı bekleniyor.','To Do'],
[8,'Teslim','Kameralı sunumu paylaş','Kamera açık demo kaydını Beykoz Drive üzerinden paylaş.','Süre en çok beş dakikadır.','Paylaşım izni doğrulanır.','Kişisel kayıt ve Drive bağlantısı bekleniyor.','To Do']
]
