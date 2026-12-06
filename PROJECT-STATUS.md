# ClipBridge — proje durumu

## 1.2.3-experimental.1 yayımlandı — 2026-12-06

- Yayın: https://github.com/LionKing53/ClipBridge/releases/tag/v1.2.3-experimental.1
  Tag ve tüm yeni paketlerin kaynak commit'i
  `638636b25274acfbc8c360a4a42b0a903dfcbde8`. İlk altı yerel commit + sürüm/
  güvenlik/belge hazırlığı GitHub'a aktarıldı. Sonraki kayıt commit'i artifact
  hash'lerini veya tag'i değiştirmez. Prerelease=true; kararlı sürüm değildir.
- Çıktı: `build/candidate-4f2feeba-36fc-4ae9-ae05-f54fc8e92cb1`.
  EXE 52.668.416 bayt, SHA-256
  `4b5942f31d1bd3f8e93ace4c7273ca93aaa184e7a4b89c21cd186174adc5fb0f`.
  ClipBridge-1.2.3-sources.zip 423.657.463 bayt, SHA-256
  `434e0719554b10908a6234e2c613ab934214893e3297ebb9effbcb51b0e37093`.
  Optional ClipBridge-1.2.3-win-x64-experimental.zip 52.198.582 bayt, SHA-256
  `3dc1e9320a3923ee8ed690e715cf81f0069896fa7d4b86360388a48360ebc2eb`.
  SHA256SUMS.txt 289 bayt, kendi SHA-256 değeri
  `75d95fa0cf4a822b1f02c47bfda72e3ed70fbce598f50a39bec09c1c82b34554`.
- Dört dosya draft'a birlikte yüklenip server digest/size doğrulandı; ardından
  prerelease görünür yapıldı. Anonim HTTP 200 ve indirme boyutları doğrulandı.
  Eski v1.2.1-experimental.1 / v1.2.2-experimental.1 metadata ve asset id/name/
  digest/size/timestamp karşılaştırması aynı; volatile download_count dışlandı.
  Hiçbir eski tag/release/asset değiştirilmedi.
- 178/178 Windows testi (atlama yok), Edge UI ve ayrı sentetik gerçek Windows
  WIC HEIC->PNG/bozuk giriş reddi geçti. Paketlenmiş kütüphanelerin beş-format
  smoke testi de geçti. Üretim npm audit sıfır bilinen bulgu; native/toolchain
  lock aynı, minimatch scoped pin 11.0.10. Fixture araçları/görselleri pakete girmez.
- 1.275 sealed dosya / 90 production dependency; metadata-only 1.276 embedded
  entry, kaynak ZIP'i 199, optional ZIP üç entry. Exact Git kaynağı/hash/path,
  manifest/source binding, özgün notice ve 391 native source/recipe hash'i geçti.
  Yeni BlueOak lisansları toplandı. isarray MIT metni kendi README'sinde;
  legacy metadata'sı boş busboy/streamsearch MIT LICENSE dosyaları da korunur.
  Lisans incelemesi scoped text/source-preservation kontrolüdür, hukuk garantisi değil.
- Yayın kaynak geçmişi: 64 commit / 776 blob / 64 metadata / 13 görsel, özel
  terimler dahil bulgu yok. Arşiv/source/privacy kontrolleri sezgiseldir; kapsamlı
  güvenlik/gizlilik garantisi değildir. Bu son kayıt push öncesi ayrıca taranır.
- publication-evidence.json, download-access-review.json, old-releases-before.json,
  old-releases-unchanged.json, publication-delivery-review.json,
  publication-embedded-resource-review.json, publication-license-review.json,
  production-audit.json ve publication-source-history.json dış kanıtlardır.
  SHA256SUMS/EN-TR RELEASE-NOTES.md aynı çıktı klasöründe; raporlar asset değildir.
- EN/TR notlar Windows codec şartını, ortak anahtar/manuel trust ve kişisel
  Goodnotes/ekran görüntüsü raporlarının kapsamını açıklar. Bekleyenler: yeni
  kurucunun temiz Windows/iPad kurulumu ve gerçek cihaz QR/UAC/firewall/sertifika
  uçtan uca kabulü. Kurucu imzasız; çalıştırılmadı. Kişisel kurulum, özel yedek,
  pano ve aktarım kayıtları okunmadı/değiştirilmedi veya pakete alınmadı.

## 1.2.3 deneysel yayın hazırlığı — 2026-12-06

- Kullanıcı LionKing53/ClipBridge yayın işini açıkça onayladı. Başlangıç HEAD
  9914fae, ağaç temiz, lock yok. Yetkili fetch sonrası güncel uzak main 9e8d013;
  yerel main tam altı commit önde, geride commit yok. v1.2.3-experimental.1 boş.
- 49a2360 HEIC/HEIF normalizasyonu ve 1c251a0 ek cihaz public-CA oturumu koddan
  incelendi. İki aktarım yolu ortak dönüşümü kullanır; QR anahtar taşımaz,
  mevcut CA/TLS/ortak anahtar korunur. QR/Windows izin gerçek cihaz kabulü yoktur.
- Paket/native metadata 1.2.3'e güncellendi. İlk production audit minimatch
  nedeniyle iki moderate advisory zinciri bildirdi; readdir-glob için minimatch
  11.0.10 sabitlendi (11.0.8 denemesi ek low advisory nedeniyle kullanılmadı).
  Son audit sıfır bilinen bulgu; native/toolchain lock değişmedi. Yeni BlueOak
  bağımlılık lisansları paket bildirimlerine dahil edilir, fixture araçları edilmez.
- Windows 178/178 test, sıfır atlama ve Edge UI geçti. Yeni 16x12 sentetik HEIC
  ile gerçek Windows WIC -> PNG ve bozuk giriş reddi tekrar geçti; clipboard yok.
  Sentetik görsel araçları resmi wheel hash'i doğrulanmış, ayrı ignored build
  dizinindedir; ilk DLL arama yolu hazırlık hatası düzeltilince kontrol geçti.
- README ve EN/TR rehberler codec şartını, ortak anahtar/manuel trust modelini ve
  yeni sürümü açıklar. Goodnotes iki yol ve iPad Kopyala/Sil aktarımı kullanıcı
  tarafından kişisel kurulumda bildirilmiştir; burada özel kayıtlar okunmadı.
  Bunlar yeni kurucunun temiz Windows/iPad veya yeni cihaz QR/UAC kabulü değildir.
- Yeni EXE/source ZIP/checksum tek temiz yayın commit'inden üretilecek. Önceki
  release/asset'ler ve kişisel kurulum/veriler değişmez. Kurucu/app çalıştırılmaz;
  hash/history/privacy/license kapıları geçtikten sonra yeni prerelease açılır.

## Yayımlanmamış — Goodnotes HEIC aktarımı — 2026-12-06

- Kullanıcı, iPad'deki mevcut kestirmelerden gelen HEIC görsellerin Windows'ta
  otomatik olarak PNG'ye dönüştürülmesini ve kişisel kuruluma uygulanmasını istedi.
  HEIC/HEIF görseli kaydetmeden önce Windows görüntü çözücüsüyle PNG'ye çevrilir.
  JPEG/PNG, metin ve belgeler önceki yolu izler. HEIF çözme desteği kurulu Windows
  codec'lerine bağlıdır. Dönüşüm 20 saniye, 40 milyon piksel ve 64 MiB çıktıyla sınırlıdır.
- Windows'ta sentetik HEIC ile gerçek PNG dönüşümü ve bozuk giriş reddi doğrulandı.
  178/178 kaynak testi ve kaynak kapısı geçti.
- Kaynak `49a2360`; kişisel eski kurulumda iki dosyalık uyumluluk yaması uygulandı.
  2.307 dosyalık özel yedek doğrulandı, 108 korunan veri dosyasının özeti değişmedi.
  Yalıtılmış legacy multipart POST gerçek HEIC'i PNG olarak kaydedip sahte pano
  yazıcısına verdi. Yeniden başlatma sonrası kurulu dosya özetleri, sentetik Windows
  dönüşümü ve uygulama sağlık kontrolü geçti. Yalnız program geri alma hazır.
  Kullanıcı, kurulu yamayla iPad'deki Goodnotes görselini Windows'a hem yerel ağ
  hem Tailscale üzerinden başarıyla aktardığını doğruladı. Makine kaydı Git dışında.

## Kişisel kurulum — sertifika QR uyumluluk yaması — 2026-11-05

- Kullanıcı ayrıca kurulu uygulamaya aktarımı onayladı. Canonical QR düzeltmesi
  `1c251a0`, teslim kaynağı `f7106a7` üzerinden eski kuruluma dar uyumluluk yaması
  olarak uygulandı. Eski çekirdek ve veri düzeni korunur; tam güncel kaynak sürümüne
  geçiş değildir. Makineye özgü tarif/hash/yedek/geri alma kayıtları Git dışında.
- 16 program dosyası: QR arayüz/API, mevcut açık CA'yı kullanan oturum, kesin eski
  kurulum bağlamı ve yalnız sertifikaya ait yeni sabit izin yardımcıları. Canonical
  resolver/guard, eski trust/remove yardımcıları, native EXE, Node, WebView SDK,
  kurulum yolu ve kullanıcı verileri değiştirilmedi. Kurucu çalıştırılmadı.
- Uygulama kısa süre durduruldu; checkout dışındaki özel ACL'li 2.256 dosyalık
  yedek dosya özetleriyle doğrulandı. 71 korunan veri dosyası başlangıç öncesi ve
  sonrası aynı kaldı. Geçmiş/favori sayıları ve dil korundu; tema/kimlik/ağ/dosyalar
  hash kontrolü kapsamındadır. Yalnız program geri alma yolu hazır, çalıştırılmadı.
  Pano API anahtarı korunur; masaüstünün geçici oturum anahtarı normal açılışta yenilenir.
- Yeniden 177/177 Windows testi, Edge TR/EN UI, uyarlanmış sahte HTTP yetki/QR/iptal,
  PowerShell parse-only ve sentetik konumda production bağlam reddi geçti. Kurulu
  sistemde health/idle API ve özel veri gösterilmeden yeni cihaz dialogu doğrulandı;
  native/runtime/SDK özetleri yedekle aynı. Kayıt `.local/certificate-deployment.json`.
- Gerçek QR indirme, UAC/firewall/sertifika ve aktarım testi bu adımda yapılmadı.
  Yeni dar izin ancak kullanıcı oturumu başlatıp Windows onayı verdiğinde hazırlanır.
  Eski kurulumun izin temizleme UI'si etkinleştirilmedi; bu yüzden kişisel metin
  otomatik temizleme düğmesi vaat etmez. Yeni certificate-only temizlik yardımcısı
  hazırdır; mevcut genel kaldırıcı değiştirilmedi/çalıştırılmadı. İndirmenin kapanması
  kuralı silmez. Temiz Windows/iPhone kabulü hâlâ bekler; yayın/EXE üretimi yoktur.

## Yayımlanmamış — ek cihaz sertifika QR'ı — 2026-11-05

- Uygulama/test/rehber kaynak commit'i `1c251a0`; bu bölümün sonraki kayıt commit'i
  yalnız teslim kaydını tamamlar. Kişisel kurulumun önceki sürümü korunmuştur.
- `1c251a0` dahil erişilebilir geçmiş taraması: 58 commit, 742 blob, 58 metadata,
  13 görsel; özel terim kontrolü dahil bulgu yok. Sezgisel kapıdır, eksiksiz güvenlik
  veya gizlilik garantisi değildir; sonraki kayıt commit'i yalnız bu iki belgeyi ekler.
- Başlangıç kaynak commit'i `9e8d013`, çalışma ağacı temizdi; geliştirme kilidiyle
  kaynak değişikliği yapıldı. Bağlantı ekranındaki Yeni cihaz bağla / Connect another
  device, ilk kurulum sonrasında mevcut açık CA için ayrı indirme oturumu açar.
  Eski QR'ın HTTPS güveni önceden varmış varsayımı kaldırıldı; eski `/local-setup`
  rehberi uyumluluk için korunur. Önceki unauthorized yanıtının kesin nedeni
  doğrulanmadı; pano uç noktalarının kimlik doğrulaması gevşetilmedi.
- Geçici HTTP dinleyicisi iki dakika, rastgele yol, en fazla 16 indirme / 4 eşzamanlı
  ağ kontrolü; yalnız açık CA, parmak izi karşılaştırması ve cihazda elle kök güveni.
  Başlık/baglanti limitleri ve async kabul sonrası süre/kapanış kontrolü bulunur.
  API anahtarı veya özel anahtar sunulmaz. Tailscale gerekli değildir.
- Önceden onaylı ve halen Private olan tam ağ/arayüz tekrar kontrol edilir. Sabit
  UAC yardımcısının ayrı certificate işlemi yalnız TCP 32148 için program/Private/
  arayüz/LocalSubnet kuralı verir; ağ kategorisini veya HTTPS/mDNS kurallarını
  değiştirmez. Kural uygulamaya ait izin temizliği/kaldırma tarafından tanınır.
  Oturum kapanınca dinleyici kapanır; firewall kuralı temizliğe kadar kalır.
- Mevcut TLS 32147 kapanmaz; CA/hostname, ortak erişim anahtarı ve ayarlar değişmez.
  Tüm cihazlar halen ortak anahtar/pano kullanır; cihaz başına kayıt/anahtar/iptal
  eklenmedi. Kullanıcı güven onayı otomatik uçtan uca başarı sayılmaz.
- Doğrulama: Windows üzerinde 177/177 test, sıfır atlama; Edge TR/EN UI testi,
  İngilizce dialog görsel kontrolü, kaynak kapısı (188 metin + 4 onaylı PNG /
  121 bağımlılık girdisi) ve diff kontrolü geçti. İlk koşudaki dinamik çeviri anahtarı
  testi hatası statik faz eşlemesiyle düzeltildi; tam paket yeniden geçti.
  Testler geçici veri/loopback ve sahte işletim sistemi adaptörleri kullandı.
- Gerçek yeni cihaz QR/UAC/firewall/sertifika kabulü yapılmadı. Kullanıcının iPad'de
  elle CA yükleme sonrası bildirdiği başarı mevcut kişisel kuruluma aittir;
  yeni QR veya temiz kurucu kabulü değildir. Kişisel uygulama/veriler değiştirilmedi,
  EXE üretilmedi, sürüm artırılmadı, yayımlanan 1.2.2 paketleri değişmedi. GitHub
  işlemi yapılmadı. Kurulu uygulamaya uygulama ayrı yedekli uyumluluk adımıdır.

## 1.2.2 tek EXE ön sürümü yayımlandı — 2026-10-15

- Kullanıcı onayıyla yeni experimental/prerelease açıldı:
  https://github.com/LionKing53/ClipBridge/releases/tag/v1.2.2-experimental.1
  Tag exact paket kaynağı `8b2c0dcd1a448e41aea4217087ba930324805fd2` gösterir.
  Geliştirme/teslim commit'leri ve yayın belgeleri GitHub'a aktarıldı; sonraki
  kayıt commit'leri verilen EXE/source ZIP hash'lerini değiştirmez.
- Dört asset aynı release'te/eşit erişimde: ClipBridgeSetup.exe,
  ClipBridge-1.2.2-sources.zip, SHA256SUMS.txt ve isteğe bağlı
  ClipBridge-1.2.2-win-x64-experimental.zip. EXE 52.521.984 bayt (~50 MiB);
  yanında payload veya ZIP çıkarma gerekmez. Kaynak ZIP'i kurulum önkoşulu değildir.
- EXE SHA-256 `6814c6afb2fabfcaf9e14b0266c9fa4b7ea1136d34b671f084e799dc33f4ec20`;
  kaynak ZIP SHA-256 `3a5134110b7081c0909a46f71a5c861866498aea09cc57310a7c371bca79c411`;
  optional ZIP SHA-256 `efd26297c9f6739822b51b718bdce5290e3bac050d34bc21043df48c42eac991`;
  SHA256SUMS dosya SHA-256 `d44567879ee6776515b756525ec1182b2f4d7319f4417ac2017ae18fdb080b43`.
  GitHub server digest/size tüm asset'lerde doğrulandı; ardından hepsine anonim
  HTTP 200 indirme erişimi ve doğru boyut doğrulandı. Prerelease=true, stable değil.
- Eski 1.2.1 tag'i 0e36f1d'de kaldı. Önce/sonra salt okunur API karşılaştırması
  eski release id/title/body/target/date ve asset id/name/size/digest/timestamp
  alanlarının değişmediğini doğruladı; yalnız volatile download_count dışlandı.
  Eski yerel dosya hash'leri de aynı. Eski release veya asset mutation yapılmadı.
- Yenilenen kontroller: 169/169 test, atlama yok; Edge UI, kaynak/diff ve
  EXE/source private-term taraması geçti. ReflectionOnly 1.254 embedded entry,
  195 source entry, üç optional ZIP entry, 396 native source entry ve 391
  source/recipe hash'i yeniden doğrulandı. Kaynak dosyaları exact 8b2c0dc ile,
  özgün notices ve source binding de gömülü payload ile eşleşti. Gerçek native
  derleme tekrarlanmadı; değişmeyen native DLL önceki source-build hash'inde.
- Kaynak aktarımından önce 50358e5 dahil geçmiş taraması 56 commit / 715 blob /
  56 metadata / 13 görselde bulgusuzdu. Kontroller sezgiseldir; eksiksiz hukuk,
  gizlilik veya güvenlik garantisi değildir. Bu son kayıt da push öncesi taranır.
- publication-evidence.json, download-access-review.json, old-release-before.json,
  old-release-unchanged.json, publication-delivery-review.json,
  publication-embedded-resource-review.json, publication-private-scan.json ve
  publication-source-history.json aday klasöründeki dış kanıtlardır; asset değildir.
- Kurucu imzasız; gerçek temiz Windows/iPhone kurulum/eşleştirme/iki yönlü aktarım/
  kaldırma ve gerçek temp ACL/COM/UAC/kesinti kabulü yapılmadı. Kurucu/uygulama
  çalıştırılmadı, kişisel kurulum/veriler değişmedi. Kararlı sürüm iddiası yok.
  SOURCE-CHECKOUT/development kuralları ve eşlikçi lisans/kaynak yükümlülükleri korunur.

## 1.2.2 yayın incelemesi — 2026-10-15

- Kullanıcı tek EXE'nin yeni experimental/prerelease olarak yayımlanmasını açıkça
  onayladı. Başlangıç HEAD d76c7c9, ağaç temiz; uzak main 4278b51, dört yerel
  geliştirme/teslim commit'i mevcut. Kilit yoktu; yayın incelemesi kilidi alındı.
- Teslim klasörü ve 8b2c0dc paket kaynağı korundu; EXE/native app çalıştırılmadı
  veya yeniden derlenmedi. 169/169 otomatik Windows testi yeniden geçti, atlama
  yok. Kaynak/diff kapıları geçti: 186 metin + 4 onaylı PNG / 121 kilit girdisi.
- ReflectionOnly EXE kaynağı bağımsız yeniden okundu: 1.254 gömülü entry,
  archive/manifest/file hash'leri doğru, hiçbir giriş noktası/yöntem çağrılmadı.
  Özgün resource kanıtı korunarak publication-embedded-resource-review.json yazıldı.
- İki ZIP, EXE ve SHA256SUMS yeniden hash'lendi; optional ZIP yalnız EXE + iki
  rehber, kaynak ZIP'i 195 girdidir. 190 uygulama dosyası exact 8b2c0dc Git
  içeriğiyle (Git'in CRLF normalizasyonu dikkate alınarak) karşılaştırıldı.
  Native eşlikçi aynı hash'te, 396 entry / 391 kaynak-recipe hash'i doğru;
  source binding ve özgün lisans/noticeler korunur. Yeni dosya gizlilik taraması
  bulgusuz; denetimler sezgiseldir, kapsamlı gizlilik/hukuk garantisi değildir.
- Eski yayımlanmış 1.2.1 yerel dosyaları aynı hash'te. Eski release metadata ve
  asset id/name/digest/size/timestamp bilgileri salt okunur snapshot ile kaydedildi;
  yeni yayın sonunda tekrar karşılaştırılacak. Eski release'e mutation yapılmaz.
- Yeni hedef v1.2.2-experimental.1; tag 8b2c0dcd1a448e41aea4217087ba930324805fd2.
  ClipBridgeSetup.exe, ClipBridge-1.2.2-sources.zip, SHA256SUMS.txt ve isteğe bağlı
  üç girdili kullanıcı ZIP'i aynı yerde/eşit erişimle sunulacak. Yüklenen server
  SHA-256/size ve anonim indirme kontrolünden sonra yayın sonucu kaydedilecek.
  Kurucu imzasız, temiz Windows/iPhone kabulü yapılmadı; kişisel kurulum/veri aynı.

## 1.2.2 tek EXE teslimi — 2026-10-14

- Paket kaynak commit'i **`8b2c0dcd1a448e41aea4217087ba930324805fd2`**; uygulama ve
  native metadata 1.2.2 / 1.2.2.0. Uygulama özellikleri eklenmedi. Önceki kod
  commit'leri `10ab6c4`, `c0d5e2a`; bu son teslim kaydı paket hash'ini değiştirmez.
- Son aday: `build/candidate-3228fdab-b3da-4ca6-b900-37a82f043b9d`.
  **ClipBridgeSetup.exe artık tek başına indirilebilir**; ayrı payload veya ZIP
  çıkarma gerekmez. Eski 1.2.1 external-payload paketlerinin şartları değişmez.
- EXE 52.521.984 bayt, SHA-256
  `6814c6afb2fabfcaf9e14b0266c9fa4b7ea1136d34b671f084e799dc33f4ec20`.
  Eşleşen `ClipBridge-1.2.2-sources.zip` 423.632.414 bayt, SHA-256
  `3a5134110b7081c0909a46f71a5c861866498aea09cc57310a7c371bca79c411`.
  Opsiyonel `ClipBridge-1.2.2-win-x64-experimental.zip` 52.058.053 bayt, SHA-256
  `efd26297c9f6739822b51b718bdce5290e3bac050d34bc21043df48c42eac991`.
- Gömülü archive SHA-256
  `b972b387b16e106ad6bfb988d8914879480c968ece008d68cf500dcd9346add4`;
  sealed manifest SHA-256
  `6592015f47568f1996a538f79fdb8ef8e78051e4a1c1810f1e26276355d0ea3c`.
- ReflectionOnly resource incelemesinde **1.254 gömülü girdi** hash/boyut/path
  doğrulandı; Setup giriş noktası veya yöntemleri çağrılmadı. Sealed dosyalar
  1.253 / 89 production bağımlılığı. Opsiyonel kullanıcı ZIP'i **3 girdi** (EXE +
  EN/TR rehber); kaynak ZIP **195**, native kaynak ZIP **396** girdi. Tüm entry
  hash/path/duplicate ve kaynak binding/noticeler doğrulandı. Private-term taraması
  uygulandı, bulgu yok; sezgisel kontrol, eksiksiz güvenlik/hukuk garantisi değil.
- Final kaynakta **169/169 Windows otomatik test**, atlama yok; Edge UI ve EN/TR
  native form layout/görsel incelemesi geçti. Sentetik çıkarma/iptal/I/O hatası/
  kesinti/foreign-owner/link/unknown-file ve veri koruyan kurulum/kaldırma testleri
  geçti. Gerçek ACL/COM/kurulum adaptörleri çağrılmadı. Özgün paket kütüphaneleriyle
  beş biçim image smoke ve production npm audit (sıfır bilinen açık) geçti.
- Eski yayımlanmış 1.2.1 EXE, kullanıcı ZIP'i ve source ZIP'i yeniden hash'lendi;
  üçü de yayımlanmış kayıtla aynı. Kişisel program/veri/kimlik/izinler değiştirilmedi;
  mevcut kurulum 1.2.1. Geçersiz veya erken kesintide sahiplik kaydı tamamlanmamış
  temp kalıntıları güvenlik için otomatik silinmez; program staging politikası ayrı.
- `SHA256SUMS.txt`, `PUBLICATION-HANDOFF.md`, `embedded-resource-review.json`,
  `delivery-review.json`, `native-smoke-review.json` ve build/archive kanıtları
  aday yanında. Exact kaynak/native/patch/recombination/notice ZIP'i EXE ile
  aynı erişimle sunulmalı. Önceki native source-build/ABI kanıtı değişmeyen
  kütüphaneler için korunur; bu görevde yeniden native derleme yapılmadı.
- Kaynak/diff kapısı geçti (186 metin + 4 onaylı PNG / 121 lock girdisi).
  Son teslim commit'i dahil geçmiş taraması teslimden önce tekrar yapılır.
  Kurucu/app çalıştırılmadı; **gerçek temiz Windows/iPhone kabulü bekliyor**.
  Deneysel adaydır; GitHub push/Release veya binary yayın onayı bu görevde yok.
  Son kontrol/yayın ayrı sohbettedir. Çalışma sonunda temiz Git/kilit bırakılır.

## 1.2.2 tek EXE kurucu — geliştirme — 2026-10-14

- Başlangıç commit'i `4278b51`. Gömülü sealed payload, arşiv SHA-256 ve özgün
  manifest/file doğrulaması eklendi; yanında payload fallback yok. FreshInstall ve
  veri koruyan kaldırma motoru değiştirilmez. Native/app sürümü 1.2.2; kişisel
  kurulum 1.2.1'de kalır. Eski yayımlanmış dosyalar/hash'ler değiştirilmez.
- Geçici çıkarma exclusive private ACL klasöründedir; normal/iptal/hata çıkışında
  yalnız envanterli dosyalar temizlenir. 24 saatten eski kalıntı için sahiplik,
  marker, manifest, inactive lease ve link/foreign-file kontrolü gerekir. Güvenli
  olmayan kalıntı silinmez. Başarısız program staging dizini eski politikaya göre
  ayrı tutulur; bu değişiklik yalnız geçici çıkarma yaşam döngüsüdür.
- Hedefli çıkarma ve EN/TR form/dil koşusu 11/11 geçti. İlk form derlemesinde
  C#5'in await/finally sınırı görüldü; temizleme await'i finally dışına alındı,
  tekrar geçti. Son tam takım **168/168**, atlama yok; Edge UI ve kaynak/diff
  kontrolleri geçti (186 metin + 4 onaylı PNG / 121 kilit girdisi). Güncel
  EXE/source paket doğrulaması teslimde ayrıca kaydedilir.
- İlk gömme denemesinde genel arşiv path validator'ının root `release.json`
  yasağına takıldı; yalnız açık embedded archive modu manifesti dahil ederken
  tüm traversal/duplicate/Windows-path sınırlarını koruyacak şekilde düzeltildi.
  Hedefli 12/12 geçti; bu ara aday final değildir. Trusted PowerShell modülleri
  kaynak inceleme betiğinde de engine yanından yüklenir.
- `c0d5e2a` ara adayının tek EXE derlemesi ve ReflectionOnly resource doğrulaması
  geçti; kurucu çağrılmadı. Son takım 169/169 geçti. Görsel incelemede kurucu
  başlığındaki eski katalog sürümü de 1.2.2'ye düzeltildi ve testle bağlandı;
  bu yüzden teslim için yeni aday üretilecek. SHA256SUMS yalnız indirilebilir
  dosyaları listeler; gömülü manifest hash'i review kanıtlarında kalır.
- EN/TR rehberler, kaynak/notice sağlama ve AGENTS yetki sınırı güncellendi.
  Yeni opsiyonel kullanıcı ZIP'i EXE + iki rehberdir; kaynak ZIP'i EXE ile birlikte
  aynı erişimle sunulur. Source guard korunur. Kurucu/app çalıştırılmadı, gerçek
  Windows/iPhone/ACL/COM kabulü hâlâ bekler. Push/Release/personal deployment yok.

## GitHub deneysel ön sürüm yayımlandı — 2026-10-14

- Kullanıcı onayıyla kaynaklar ve eşleşen iki ZIP GitHub'a aktarıldı:
  https://github.com/LionKing53/ClipBridge/releases/tag/v1.2.1-experimental.1
  Release prerelease=true, stable/latest değildir. Tag/paket kaynak commit'i
  `0e36f1d4b87afee60df5665f26de8db1fde7f4f3`; sonraki kayıtlar bu hash'leri değiştirmez.
- İngilizce asset adları: `ClipBridge-1.2.1-win-x64-experimental.zip`,
  `ClipBridge-1.2.1-sources.zip`, `SHA256SUMS.txt`. EXE ayrı asset olarak sunulmaz.
  ZIP içinde EN/TR rehberleri READ-ME-FIRST.md ve READ-ME-FIRST.tr.md adındadır.
- Kullanıcı ZIP'i 52.470.168 bayt, SHA-256
  `4349d91226eb86e91a24e8f07cb2000b224030f3e5ed84321585fdad213512e7`.
  Kaynak ZIP'i 423.615.159 bayt, SHA-256
  `9cdb87730a8c306cbb3f61eef4690d5011deb140b4cd62bef39bb24008d677e1`.
  Setup SHA-256 `048a0f068819579c00b847623a5f0e8660d547d8371a7e40e190d1f2d3102b07`;
  manifest SHA-256 `ea04cc12c88cbb443fb03a82a17320ccf94b703c4c332c87e56b1fc03c20a3c4`.
- Yeni çıktı `build/candidate-63511f36-5a00-48d1-9b8a-47fbc44d04fa`; 1.253 sealed
  file / 89 production dependency, 1.257 kullanıcı ve 191 kaynak ZIP entry.
  Tüm manifest boyut/hash/path, native eşlikçi ve 391 source/recipe hash'i,
  lisans/notice, kaynak binding ve iki rehber eşitliği kontrolü geçti.
- 162/162 Windows otomatik test, atlama yok; paketlenmiş özgün npm ile beş biçim
  image smoke geçti. Gerçek native yeniden derleme önceki CI kanıtıdır; DLL aynı
  hash'i taşıyor. Kurucu/app yalnız derlendi, çalıştırılmadı. Temiz Windows/iPhone
  kurulum/aktarım/kaldırma kabulü hâlâ yapılmadı; kararlı sürüm iddiası yok.
- Kaynak yayın öncesi geçmiş kontrolü 50 commit / 663 blob / 50 metadata /
  13 tarihsel görselde bulgusuz. Yeni dosya gizlilik taraması ve source gate geçti;
  bu kontroller sezgiseldir, eksiksiz gizlilik veya hukuk garantisi değildir.
- Önce draft'a üç asset yüklenip GitHub SHA-256/size ile doğrulandı; sonra
  prerelease açıldı. İki ZIP ve checksum'a anonim HTTP erişimi doğrulandı.
  GitHub otomatik source archive'ı sağlanan native source eşlikçisinin yerine geçmez.
- `publication-evidence.json`, `download-access-review.json`, `uploaded-assets.json`,
  `delivery-review.json`, `native-smoke-review.json`, `final-history-review.json`
  ve SHA256SUMS aynı ignored build klasöründedir; kullanıcı ZIP'ine girmez.
  Üretici review-needed kayıtları tarihçedir; yayın kararı bu doğrulamalar ve
  kullanıcının açık aktarım onayıyla ayrıca verildi. Eski paketler/hash'leri
  korundu. Kişisel kurulum/veriler değişmedi; kilit tamamlanınca bırakılır.

## Deneysel GitHub aktarımı hazırlığı — 2026-10-14

- Kullanıcı sade dağıtımı inceledikten sonra gerekli kaynak/paket aktarımını ve
  İngilizce dosya adlarını onayladı. Hedef tag `v1.2.1-experimental.1`, prerelease;
  kararlı sürüm veya gerçek temiz Windows/iPhone kabulü iddia edilmez.
- `--experimental-release` açık üretim modu private acceptance'tan ayrılır;
  varsayılan source guard ve özel test kapıları korunur. Kaynak ZIP hash binding
  değişmez; kurucu/ZIP yalnız yeni temiz commit'ten üretilir, eski çıktılar korunur.
- Rehber adları READ-ME-FIRST.md / READ-ME-FIRST.tr.md. Kullanıcı ZIP adı
  ClipBridge-1.2.1-win-x64-experimental.zip; kaynak ZIP ve SHA256SUMS.txt aynı
  indirme yerinde eşit erişimle sunulur. EXE ayrı asset olarak yüklenmez.
- 162/162 Windows otomatik test geçti; atlama yok. Yeni streaming privacy scan
  UTF-8/UTF-16 chunk sınırı testi ve eksik/conflicting build mode testleri geçti.
  Kaynak/diff kontrolü geçti. Paket/privacy/history incelemesi yayın öncesi
  yenilenir; önce kaynaklar, sonra iki ZIP'in tamamını taşıyan draft release
  doğrulanarak görünür yapılır. Kişisel kurulum/veriler değişmez.

## Sade dağıtım teslimi — 2026-10-14

- Paket kaynak commit'i `7550da440f21a50e327e3226549a0fa6f50084e6`, sürüm 1.2.1.
  Bu sonraki teslim kaydı paket kaynağını veya hash'lerini değiştirmez.
- Yeni klasör: `build/candidate-5b0a609c-b873-43cf-890d-112338edba8a`.
  Kullanıcı ZIP'i `ClipBridge-1.2.1-win-x64-test.zip`, 52.470.270 bayt (~50 MiB),
  SHA-256 `c97e46e2c6633bbd4cf4cd84db267ca7dcfbad1b00ad1aa15ac92c2bdbeb2c57`.
  Kaynak ZIP'i `ClipBridge-1.2.1-sources.zip`, 423.612.077 bayt (~404 MiB),
  SHA-256 `fae4b77e97566a49fef1b785d8ff9732782baca78f1af57e3770347f7cd369c6`.
- Kurucu SHA-256 `2c00f28edc551766fc0c60caa9ff3620451366565a1caff3fe11360a5bf2863e`;
  manifest SHA-256 `3ab75b4731b5d47fb0328b90ed25d0e03af0bead84abcba3d6b6798e4f18874e`.
  EXE tek başına dağıtılmaz; kurucu ve payload aynı çıkarılmış klasörde kalır.
- Yeni manifest 1.253 dosya / 89 production bağımlılığı; kullanıcı ZIP'i 1.257,
  kaynak ZIP'i 191 entry. Kaynak eşlikçisi 186 allowlisted uygulama dosyasını ve
  özgün native ZIP'i içerir; native ZIP 396 entry / 391 arşiv-recipe hash'iyle
  yeniden doğrulandı. Kaynak guard, testler, Cloud/development kuralları korunur.
- Son arşivden her manifest dosyasının boyut/hash'i, safe/unique path, Setup,
  source binding, EN/TR rehber eşitliği ve özgün lisans/notice kopyaları geçti.
  Kullanıcı/yeni kaynak dosyaları kişisel terim taraması bulgusuz. Değişmeyen
  native kaynaklar önceki doğrulanmış eşlikçi ve her pinned arşivin hash'iyle
  kontrol edildi; sıkıştırılmış native arşivler tekrar metin gibi taranmadı.
  Kaynak/paket denetimleri sezgiseldir, kapsamlı gizlilik garantisi değildir.
- Paketlenmiş özgün npm kütüphaneleriyle PNG/JPEG/WebP/TIFF/SVG→PNG bellek testleri
  geçti. DLL hash'i önceki gerçek source-build/ABI sonucuyla aynı; native derleme
  yeniden koşulmadı. Kurucu/native app yalnız derlendi, çalıştırılmadı. Sentetik
  kurulum/kaldırma testleri yeni lisans/binding dosyalarını sahiplikli envanterde
  doğrular; gerçek cihaz kurulum/aktarım/kaldırma kabulü değildir.
- 7550da4 geçmiş kontrolü: 48 commit / 646 blob / 48 metadata / 13 tarihsel görsel,
  bulgu yok. `SHA256SUMS.txt`, `delivery-review.json`, `native-smoke-review.json`,
  `source-history-review.json`, dış review/SBOM ve teslim notu aynı klasördedir;
  raporlar kullanıcı arşivine girmez. Önceki 475.785.100 baytlık ZIP'in kayıtlı
  SHA-256 değeri yeniden doğrulandı; eski paket değiştirilmedi.
- İnceleme için iki ZIP hazır; GitHub kaynak push/EXE/Release yayını yapılmadı.
  Yayın aşamasında iki ZIP ve hash kaydı aynı erişilebilir indirme yerinde birlikte
  sunulmalı; public prerelease etiketi/metadata ve kullanıcı onayı ayrıca gerekir.
  Temiz Windows/iPhone kabulü bekler, kararlı sürüm iddiası yok. Kişisel kurulum
  ve veriler değişmedi; Git kayıtları yereldir, kilit teslimde bırakılır.

## Kullanıcı dağıtımı sadeleştirme — 2026-10-14

- Başlangıç kaynak commit'i `c06a3e6`; kişisel kurulum/veriler değişmez.
  Kullanıcı README'leri sadeleştirildi; geliştirme/Cloud kuralları depoda kalır.
- Installable üretiminde uygulama/native kaynakları ayrı, exact-commit kaynak
  ZIP'inde korunur. Sealed `licenses/SOURCE-PACKAGE.json` kaynak ZIP hash'ini
  bağlar; eşleşmeyen/eksik kaynakla kullanıcı arşivi üretilemez. İki ZIP yayın
  aşamasında aynı indirme yerinde eşit erişimle birlikte sunulmalıdır.
- Kullanıcı ZIP'i yalnız kurucu, payload ve kısa EN/TR rehber içerir. Lisanslar
  payload/licenses ve özgün npm dosyalarında korunur; source/test/Cloud belgeleri
  kaynak eşlikçisindedir. Envanter/SBOM/derleme kanıtları dış review klasöründedir.
- Windows tam test koşusu 160/160 geçti; atlama yok. Son kaynak-eşlikçi giriş
  düzenlemesinden sonra ilgili üç dağıtım testi tekrar geçti. Manifest bazlı
  sentetik C# kurulum/kaldırma testi lisans ve source binding dosyalarıyla geçti;
  uygulama/kurucu veya gerçek OS adapter'ı çalıştırılmadı. Kaynak kontrolü 182
  metin + 4 onaylı PNG / 121 kilit girdisi ve diff kontrolü geçti.
- Yeni paketler temiz yerel commit'ten üretilecek; önceki paketler ve hash'leri
  tarihsel olarak korunur. Paket sonucu ayrı takip kaydına yazılır. Bu görev
  GitHub push/binary release onayı değildir; temiz Windows/iPhone kabulü bekler.

## Cloud kuralları — kaynak yayın incelemesi — 2026-10-12

- Yayın sohbeti mevcut yedi dosyanın değişikliklerini koruyarak inceledi; çalışma
  sözleşmesi, platform sınırları ve kaynak izin listesi tutarlı bulundu.
- Yerel ve uzak `main` inceleme başlangıcında `d45f6a8` idi. Windows üzerinde
  `npm.cmd run check:source` yeniden geçti: 177 metin, 4 onaylı PNG, 121 kilit
  girdisi. `git diff --check` geçti; belge değişikliği için uygulama testleri
  yeniden çalıştırılmadı. Cloud ortamı veya kullanıcı bildirimleri doğrulanmadı.
- Kullanıcı yalnız bu kaynak değişikliklerinin commit/GitHub aktarımını onayladı.
  Commit sonrası erişilebilir Git geçmişi kontrolü geçmeden push yapılmaz.
  Ürün sürümü ve mevcut paket kaynağı/hashi değişmez; EXE/Release yayınlama,
  paket üretimi veya kişisel kurulum/veri değişikliği bu işin kapsamı değildir.
- Aşağıdaki commit edilmemiş yerel teslim kaydı önceki geliştirme oturumuna aittir.
  Bu yayın görevinin kesin commit kimliği Git kaydından alınmalıdır.

## Cloud çalışma sözleşmesi — 2026-10-12

- Kullanıcı repo bağlantısı, Linux Cloud ortamı, Installation Script/Start-Skill
  ayarları ve iPhone erişiminin tamamlandığını bildirdi. 129 başarılı / 17 Windows
  testi atlanmış sonucu kullanıcı bildirimidir; Cloud commit'i/ortam tanımı/logları
  burada doğrulanmadı veya yeniden çalıştırılmadı.
- AGENTS, CLOUD-WORKFLOW, TESTING ve roadmap: tek repo/ayrı çalışma kopyaları,
  Cloud dal/PR, dosya sahipliği, yalnız yerelde geçerli kilit, yetkili Git aktarımı,
  Linux skip/Windows test ayrımı ve commit'e bağlı devir kaydı eklendi.
- Başlangıç yerel commit'i `d45f6a8`; ürün/paket/kişisel kurulum sürümü 1.2.1
  değişmedi. Bu iş yalnız belge/kaynak izin listesi düzenlemesidir; hazır EXE/ZIP
  yeniden üretilmez. Commit/fetch/pull/push, Cloud ortamı değişikliği veya kişisel
  dağıtım yapılmadı. `npm.cmd run check:source` geçti: 177 metin + 4 onaylı PNG /
  121 kilit girdisi. `git diff --check` geçti. Yalnız belge değiştiği için uygulama
  testleri yeniden çalıştırılmadı; eski sonuçlar yeni koşu sayılmaz. Değişiklikler
  yerelde commit edilmemiştir; Cloud/GitHub'a henüz ulaşmaz. Çalışma kilidi teslimde
  bırakılır. Sonraki yayın/senkronizasyon işi bu yedi dosyayı korumalıdır.

## Yayın incelemesi teslimi — 2026-10-10

- Paket kaynağı **`9fe771411ad5db3aa8504db78544252f4e447c1c`**, 1.2.1.
  Sonraki kayıt commit'i bu paketin kodunu/hash'lerini değiştirmez.
- Güncel aday: `build/candidate-ef6025f7-af9b-42cb-ad66-842f97b7d9ee`.
  ZIP `ClipBridge-1.2.1-win-x64-test.zip`, 475.785.100 bayt (~454 MiB), SHA-256
  `168e5781cf3b157f0966686d0123ff3eb9e8832a6a37744111a5655092aae787`.
  Setup SHA-256 `dd67310a309a9929c25f8839a5b02aea07d686d3428ac9c5a6da8fae412af202`.
  Manifest SHA-256 `3a6439d2fe7e18d332fe90e58ad521263d6acf78f13451900558195df3b77395`.
- Final ZIP **1.441 entry**, sealed **1.436 file / 89 production bağımlılığı**.
  Her payload entry'nin hash/length'i, case-insensitive unique/safe path, Setup,
  manifest ve READ-ME-FIRST eşitliği yeniden geçti. UTF-8/UTF-16 kişisel terim
  taraması bulgusuz. Üç özgün Rust metninin final review kopyasında kalması ve
  paket DLL hash'inin gerçekten yeniden üretilen hash ile eşitliği doğrulandı.
- Eşlikçi 28 native + 2 runtime + 357 Cargo + 4 recipe / 749 original notice;
  payload/sources içinde, SHA-256
  `71ee330c3aee34fd6c0ad033551acabcc0b3c8f8adbc3c88792fa9a7645aa4ba`.
  Native kaynak ve Windows ABI başarı kanıtları önceki bölümde ve
  `build/native-ci-38056080637` altında saklanır. GitHub CI artifact'leri üç gün
  sonra silinebilir; yerel kanıt kopyaları ignored build/ içinde korunur.
- `delivery-review.json`, `archive-evidence.json`, `setup-build-evidence.json`,
  `candidate-evidence.json`, `SHA256SUMS.txt` ve `PUBLICATION-HANDOFF.tr.md`
  güncel aday klasöründedir. Eski c3a269f/ara adaylar final yerine kullanılmaz.
- 157/157 full test (7e03f1d), boş PSModulePath extractor probe, ayrı Windows
  fresh-stage native decode/setup compile ve source/diff kapıları geçti.
  9fe7714 geçmiş taraması **45 commit / 616 blob / 45 metadata / 13 görsel**
  bulgusuz. Son kayıt commit'i de yayın öncesi ayrıca taranır.
- Native teknik/source/notice/recombination engeli ve güncel paket kontrolü kapandı.
  **Owner experimental release review için hazır; binary yayın onayı verilmedi.**
  Üretici private-acceptance/pending metadata'sı değiştirilmedi; bu dış teslim
  incelemesi üretici kapılarının sonucunu ayrı kaydeder. Public prerelease etiketi
  ve onay kayıtları yayın adımında netleştirilmelidir. Kararlı sürüm değildir.
- Temiz Windows/iPhone kurulum/aktarım/kaldırma kabulü ertelenmiş ve doğrulanmamış
  kalır. EXE/ZIP yayımlanmadı, uygulama/kurucu çalıştırılmadı. EXE tek başına
  dağıtılmaz; ZIP çıkarıldığında Setup ile payload yan yana kalır. Kişisel kurulum
  1.2.1 ve verilerine dokunulmadı. Çalışma sonunda temiz ağaç ve kilit bırakılır.

## Native kontrol sonucu — 2026-10-10

- Linux job https://github.com/LionKing53/ClipBridge/actions/runs/38056080637/job/114224790630
  **başarılı**; native kaynak commit'i `bcce813191ee4e24943ab831406d128405cb2ccb`.
  Aynı koşudaki eski Windows hazırlık hatası genel koşuyu kırmızı bırakır.
- Ayrı Windows doğrulaması https://github.com/LionKing53/ClipBridge/actions/runs/38058678968
  **başarılı**, helper kaynağı `0700c0921abd8fd93d986e2cd20e8d1747ed22a0`.
  PNG/JPEG/WebP/TIFF/SVG→PNG, fresh candidate sealing ve Setup derlemesi geçti.
- Rebuilt ve özgün npm DLL aynı SHA-256:
  `06dab07cc386748513337a31672b1d5269fbc770a14ff403080575665bf0813f`.
  Gerçek tekrar derlemenin aynı bayt üretmesi doğrulandı; C++ wrapper/addon özgün
  kaldı. Whole build/host compiler reproducibility iddia edilmez.
- Kanıtlar `build/native-ci-38056080637`: artifact SHA-256
  `140eb8a94dff0d87221de0bbfe1d1f56d501cf5dbb2334b2d68fc9188c941ca6`,
  430.767.110 bayt. DLL hash ve source ZIP'in 402 entry / 391 kayıt hash/path
  kontrolü geçti. CI source bundle SHA-256
  `5fbf5043a8bc562abd26d5bb881e92201f658627cb0f29ad550a9fad9baa1221`.
  CI collector 740 metin, Windows collector 749 metin sayar; count eşitliği
  kaynak kapsama kanıtı değildir. Her iki ZIP özgün aynı arşivleri korur.
- Windows JSON artifact SHA-256
  `262c2ec73e57c404a7d571f4bb2b24881298818e980728c30c1b76dd125faacc`;
  içerik/scope/DLL hash kontrolü geçti. appLaunched/installerExecuted/realClipboardAccess
  false; cleanDeviceAcceptance pending; binary yayın onayı false olarak korunur.
- LGPL kaynak/noticeler, Cairo LGPL yolu, Rust güncel telif ve açık kaynak
  recombination hükümleri deneysel dağıtım kapsamında incelendi; bu kapsamdaki
  native engineering blocker kapandı. Nihai yeni ZIP kontrolü/yayın adımı ayrı;
  temiz Windows/iPhone kabulü bekler. Önceki native-bekliyor kayıtları tarihseldir.
  Kişisel kurulum/veriler değişmez. Yeni paket güncel kaynaktan üretilir.

## Gerçek native derleme ve Windows hazırlık düzeltmesi — 2026-10-10

- Koşu `38056080637` Linux job'u **başarılı**: sabit host-toolchain preflight,
  Windows x64 native kaynak derlemesi, DLL/source toplama ve artifact teslimi geçti.
  Windows job'u DLL yükleme öncesinde toolchain çıkarma sırasında başarısız:
  inherited PowerShell module path ile Get-FileHash bulunamadı. ABI geçmedi sayılır.
- Extractor Windows PS engine yanındaki Management/Utility/Security modüllerini
  açıkça yükler. Boş inherited PSModulePath ile gerçek pinned archive extraction
  ve OpenJS imza kontrolü dosya-only probe'da geçti; Node/app/kurucu çalıştırılmadı.
- Başarılı Linux çıktısını yeniden kullanmak için manuel Windows-only ABI işi
  eklendi; aynı repo/run artifact'ini read-only token ile indirir. Linux derlemesi
  tekrarlanmaz. Yeni Windows sonucu ayrıca kaydedilir; binary onayı henüz yok.
- `7e03f1d` kaynakta **157/157** test yeniden geçti. Yeni eşlikçi
  `build/native-sources-6ae56508-aad1-4ed0-a939-00b827773923`, 28 native + 2 runtime
  + 357 Rust + 4 recipe / 749 notices; SHA-256
  `71ee330c3aee34fd6c0ad033551acabcc0b3c8f8adbc3c88792fa9a7645aa4ba`.
- Dosya-only ara aday `build/candidate-94b953c4-4de2-4995-8d61-084c6d708df1`,
  kaynak `7e03f1d`, sealed 1.435 file / 89 prod bağımlılığı; bütünlük geçti.
  Bu aday sonraki extractor/Windows-only workflow değişikliğini içermez; final
  paket olarak yayınlanmaz. Eski teslim ve kişisel kurulum/veriler değişmez.

## Rust standard-library bildirim kontrolü — 2026-10-10

- Sabit MXE Rust nightly 2026-09-24 kaynak arşivi dosya-only indirildi;
  SHA-256 `f2c139528ba025f1141935df4f634e18db614b9b3b1cf2ea59e3675a6ade89f3`
  / 263.102.648 bayt eşleşti. Hostta Rust/upstream kod çalıştırılmadı.
- Özgün root COPYRIGHT, LICENSE-MIT ve LICENSE-APACHE okundu. Apache metni
  eski toplamada aynıydı; güncel Contributors telif metni/MIT varyantı değildi.
  Üç özgün metin THIRD-PARTY-NOTICES.md içinde korunur. İkili lisans seçeneği
  olan Rust std bölümleri için Apache-2.0 yolu kaydedilir; diğer kod yeniden
  lisanslanmaz. Full compiler arşivi review girdisidir, kurucuya eklenmez.
- Fresh candidate genel bildirim dosyasını ayrıca review/ altına kopyalar;
  source snapshot da korur. Kaynak eşlikçisinin 28+2/357/4 envanteri değişmez.
  Yeni paket bu bildirim ve logo/runtime takibini içermelidir. Devam eden CI
  önceki commit'ten çalışır; native/ABI sonucu ve binary onayı hâlâ bekler.

## Devam eden doğrulama ve hash ölçütü — 2026-10-10

- İlk koşu `38052988643` iptal edildi; host LLVM aşamasındaydı ve başarı kanıtı
  değildir. İptal edilen job logu ignored `.local/` altında saklandı.
- Yeni koşu https://github.com/LionKing53/ClipBridge/actions/runs/38056080637
  kaynak `bcce813191ee4e24943ab831406d128405cb2ccb`. Aynı MXE/clang ve boş Windows
  target preflight geçti; kaynak kütüphane derlemesi devam ediyor. ABI bekliyor.
- Windows helper'ında farklı DLL hash'i zorunluluğu kaldırıldı: gerçek tekrarlanabilir
  derleme aynı baytları üretebilir. Derleme kaydı/boş target/sabit kaynaklar kanıttır;
  helper iki hash'i ve eşitlik sonucunu kaydeder. Node syntax geçti. Devam eden
  koşu eski helper'ı içerir; olası yalnız eşitlik hatası sonuçta ayrıca ele alınır.
- Kaynakta bu helper değişikliği uygulama işlevi veya kişisel kurulum değiştirmez.
  Native/ABI/yayın onayı sonuç alınmadan verilmez.

## Native ortam optimizasyonu — 2026-10-10

- İlk koşu `38052988643` host LLVM derleyicisini de sıfırdan kurmaktadır;
  bu koşu başarılı native derleme/ABI kanıtı değildir. Yerine sabit upstream
  host-toolchain image ile aynı native kaynak kontrolü hazırlanmıştır.
- Image digest `306f986a3e9daea18a03f30694a9843524e2ccdf90a0b5833cb51120186375bd`.
  Registry manifest/config ve repo katmanının SHA-256 değeri dosya-only okundu;
  içindeki MXE checkout `c36160b231e66e1cbe032ed54aef7617e8b259da` ile eşleşir.
  Hostta image/container/upstream kod çalıştırılmadı.
- CI image içindeki aynı MXE commit'ini, clang 23.1.2'yi ve Windows static/shared
  target alanlarının yokluğunu çalışırken doğrulamak zorundadır. Ardından native
  Windows kütüphane/runtime kaynakları derlenir; host compiler bootstrap'ı ve
  bitwise reproducibility iddia edilmez. Kaynak eşlikçisi ek runtime girdilerini
  de kapsar. Python syntax, source ve diff kapıları geçti.
- Yeni koşu sonucu ayrıca kaydedilir; binary onayı, gerçek cihaz kabulü ve
  kişisel kurulum değişikliği yok. Önceki koşu iptali başarı olarak sayılmaz.

## Yayın sohbeti ara kaydı — 2026-10-10

- GitHub main `5857e75`: teslim kaynakları, logo ve ek runtime kaynak kapsamı
  yayımlandı. Önceki logo kaydındaki "henüz gönderilmedi" ifadesi tarihsel kayıttır.
  Son kaynak commit'inde erişilebilir geçmiş kontrolü **39 commit / 581 blob /
  39 metadata / 13 onaylı görsel**; özel terim bulgusu yok.
- Koşu: https://github.com/LionKing53/ClipBridge/actions/runs/38052988643
  (`b0495cb` kaynağı). 13:23 UTC kontrolünde gerçek derleme sürüyor;
  Windows ABI işi henüz başlamadı. Başarı, dağıtım onayı veya temiz cihaz kabulü
  iddia edilmez. EXE/ZIP Release yayımlanmadı.
- Sonraki CI kaynak toplama adımı büyük arşivleri tek geçişte okur. Dosya-only
  kontrolünde LLVM'den beş, MinGW'den iki runtime metni okundu; Python syntax
  geçti. Tam 157 test kaydı önceki kaynak kapsamı değişikliğine aittir.
- Eski teslim paketi ve kişisel kurulum/veriler değiştirilmedi. Kişisel kurulum
  1.2.1; kaynakta sonraki logo/paket kontrolü değişiklikleri bulunur.

## Ek runtime kaynak kapsamı — 2026-10-10

- Sabit MXE tarifleri yalnız versions.json'daki 28 bileşeni değil, LLVM
  compiler-rt/libc++/libc++abi/libunwind ve MinGW CRT kaynaklarını da kullanır.
  LLVM 23.1.2 ve MinGW 57b5950 arşivleri tarif checksum'larıyla indirildi;
  özgün runtime lisans metinleri incelendi. Runtime kayıtları ayrı tutulur.
- İndirme/eşlikçi üretimi bu iki arşivi kapsar; fresh candidate eski veya
  yanlış runtime hash/URL envanterini reddeder. 15/15 hedefli ve **157/157 tam
  test** geçti; atlanan yok. Kaynak kapısı 175 metin + 4 PNG / 121 kilit girdisi
  geçti. Uygulama işlevi ve kişisel kurulum değişmez.
- Yeni kaynak eşlikçisi: `build/native-sources-3250f811-5f3c-4a4e-a884-d80698ede198`;
  422.304.771 bayt / 396 entry / 391 arşiv-tarif kaydı / 749 notice metni.
  SHA-256 `cf7d38980b8c9efbfc62c3e74c8af878df68859477e1b536c20e4e02b0103317`.
  ZIP/entry hash kontrolleri geçti. Bu dosya binary onayı değildir; eski
  `c3a269f` teslim ZIP'i/özeti değiştirilmedi. Yeni paket yeni kaynak eşlikçisini
  kullanmalıdır; eski 28-entry kaynak kapsamı eksiksiz linked-code kanıtı değildir.
- GitHub Actions koşusu `38052988643`, kaynak `b0495cb`, ayrı Linux ortamında
  gerçek derleme aşamasındadır. Bu koşu runtime ilavesinden önce başladı;
  sonuçları ek kaynak incelemesiyle birlikte değerlendirilir. ABI/derleme
  tamamlandı sayılmaz; temiz cihaz ve binary yayın kapıları açık kalır.

## Ayrı native doğrulama hazırlığı — 2026-10-10

- Teslim paketi yeniden okundu: SHA256SUMS girdileri, ZIP'in 1.436 entry'si,
  sealed 1.431 dosya ve kaynak eşlikçisinin 394 entry/389 arşiv-tarif hash'i
  doğrulandı; özel terim bulgusu yok. Paket kaynağı hâlâ `c3a269f`; logo
  düzeltmesi `88b1f0d` bu eski pakette yok. Eski paket/kişisel kurulum değişmez.
- Gerçek libvips derlemesi için yalnız manuel GitHub Actions işi eklendi:
  sabit vips/MXE tarifleri, prebuilt OCI kapalı, hareketli MXE dalı yerine
  sabit commit ve TTY'siz paketleme. Derlenen DLL kaynak/noticeler ve tam
  uyarlama girdileriyle birlikte kısa ömürlü doğrulama artifact'ine alınır.
- Windows CI yalnız libvips-42.dll'i fresh candidate içinde değiştirir;
  özgün sharp C++ wrapper/addon korunur. Farklı DLL hash'i, sürüm envanteri,
  PNG/JPEG/WebP/TIFF/SVG decode, sealed manifest ve kurucu derlemesi kontrol
  edilir. Uygulama/kurucu çalıştırılmaz; gerçek cihaz kabulü değildir.
- Hazırlanan iş başarılı çalışmadan native/ABI kapısı tamamlandı sayılmaz.
  Kaynak/syntax denetimleri yerelde geçmiştir; kaynak yayını öncesi geçmiş
  yeniden taranır. Lisans/dağıtım onayı ve public binary release ayrıdır.

## Logo okunaklılığı — 2026-10-10

- Kaynak tabanı `43f8dfc`. Masaüstü c/b monogramında -6px harf aralığı ve
  b harfinin yukarı kayması kaldırıldı. Harfler 3px boşlukla aynı satırda;
  39px simgede 24px yazıyla daha rahat okunur. TR/EN ve tüm masaüstü
  sayfaları aynı CSS kuralını kullanır. Cihaz çizimli SVG/ICO'da c/b harfi yoktur.
- Gerçek English seçimiyle sentetik açık/koyu geçmiş görselleri yenilendi;
  görsel/gizlilik kontrolü ve Edge UI geçti. Güncel ve geçmiş PNG hash'leri
  manifestte korunur. Uygulama davranışı değişmedi; tam test takımı tekrarlanmaz.
  Kaynak kapısı 172 metin + 4 onaylı PNG / 121 kilit girdisi ve diff kontrolü
  geçti; GitHub yayını öncesi son commit dahil geçmiş taraması tekrar gerekir.
- Bu değişiklik ayrı yerel commit olarak kaydedilir; GitHub'a henüz gönderilmez.
  Diğer sohbetin paket teslimi incelendikten sonra kaynak yayını birlikte ele alınır.
- `c3a269f` kaynaklı hazır EXE/ZIP bu sonraki logo düzeltmesini içermez;
  aday paket/özetler değiştirilmedi veya yeniden üretilmedi. Kişisel kurulum
  1.2.1 ad/dil yaması olarak kalır, bu CSS düzeltmesi kuruluma uygulanmadı.
  Temiz cihaz/libvips/dağıtım kapıları açık. Çalışma sonunda kilit bırakılır.

## 1.2.1 deneysel aday teslimi — 2026-10-10

- Paket kaynak commit'i **`c3a269fe1455e0993947a8c59c1b4b6d71c4e05c`**;
  bu teslim commit'i yalnız kayıt günceller. Kod/ürün sürümü 1.2.1.
- Çıktı: `build/candidate-75f7e23a-a177-432f-821f-ea3da0bf9ceb`.
  EXE tek başına çalışabilir kurulum dağıtımı değildir; ZIP'in tamamı çıkarılmalı,
  `ClipBridgeSetup.exe` ile `payload` yan yana tutulmalıdır. Kurucu çalıştırılmadı.
- ZIP 280.812.365 bayt; SHA-256
  `b1ef8131e6562b086feac9b4d9ec844b0c3ad1b9ddd7361859b81dbe17b1cecb`.
  Setup 108.544 bayt; SHA-256
  `54cadd9708e0721c4c1bc141c0fc77b5c4d8737be1cca18c756088bf343f4c3c`.
- Native kaynak ZIP 227.428.167 bayt, ayrıca binary ZIP içinde; SHA-256
  `a6cf2e5eec1209d979c091d44dab5b65ec5536fa3a0faf4702146e3281f3016c`.
  Manifest SHA-256
  `9b71f73b69ee95f8fe82ad22238b63def1f4bd5bcb663495308119b456d0b200`.
- Sealed payload 1.431 dosya / 89 production bağımlılığı. Son ZIP'in 1.436 ve
  native kaynak ZIP'inin 394 girdisi yeniden okundu; tüm beklenen entry hash'leri,
  benzersiz/güvenli yollar ve kişisel terim kontrolleri geçti. Native kaynak
  arşivleri özgün sabit hash'leriyle korunur. Sonuçlar sezgiseldir, garanti değildir.
- Paketlenen özgün npm kütüphanesiyle PNG/JPEG/WebP/TIFF/SVG→PNG bellek içi smoke
  geçti; app/kurucu/pano/izin işlemi yok. Node 24.15.0 yayıncı doğrulaması geçti;
  WebView2 SDK 1.0.4258.31, Runtime pakette yok. Production npm audit sıfır açık.
- 156/156 + UI/kaynak kontrolü yukarıdaki hazırlıkta geçti. Paket kaynağı geçmiş
  taraması 35 commit / 551 blob / 35 metadata / 11 onaylı görsel, bulgu yok;
  teslim commit'i sonrasında yeniden taranır. İlk smoke çağrısındaki yanlış cwd
  ve yerel inceleme betiğinin execution-policy engeli düzeltildi; bunlar uygulama
  hatası değildir, makine policy'si değiştirilmedi. Son kontroller geçti.
- Yan dosyalar: `SHA256SUMS.txt`, `PUBLICATION-HANDOFF.tr.md`,
  `delivery-review.json`, `native-smoke-review.json` ve build/archive kanıtları.
  Özel `build/` çıktıları Git'e girmez; yayın sohbeti dosyaları yeniden denetler.
- **Tamamlanmayan dağıtım işi:** gerçek libvips derlemesi, rebuilt DLL ABI kabulü
  ve nihai statik linked-component/lisans uygunluğu. Hostta OCI/kurulu WSL yok;
  ayrı ortam kararı korunur. `cairo/COPYING` LGPL-2.1/MPL-1.1 alternatifleri için
  GPL uyumlu dağıtım yolu da son reviewer tarafından değerlendirilmelidir.
- **Gerçek temiz Windows/iPhone kabulü bekliyor.** Hedef deneysel ön sürüm;
  mevcut aday `approvedForPublication=false` olarak kalır, native kapı kapanmadan
  binary yayınlanmaz. Kararlı sürüm veya gerçek cihaz başarısı iddia edilmez.
  Kişisel kurulum sürümü/verileri değişmedi; GitHub işlemi yapılmadı.

## 1.2.1 deneysel paket hazırlığı — 2026-10-10

- Kullanıcı temiz Windows/iPhone kabulünü erteledi; kişisel kurulum bu çalışmada
  değiştirilmez. Yeni özellik, GitHub işlemi veya sistem ortamı kurulumu yok.
- Tam test takımı 156/156, atlanan yok; Edge masaüstü UI kontrolü geçti.
  Kaynak kapısı 172 metin + 4 onaylı PNG / 121 kilit girdisi geçti.
  `npm audit --omit=dev` sıfır bilinen npm açığı bildirdi; native güvenlik taraması
  veya kapsamlı güvenlik denetimi yerine geçmez.
- Windows sharp 0.35.5 / libvips 8.18.7 envanterindeki 28 sürümün tamamı kaynak
  kilidiyle eşleşti; her native arşiv için özgün lisans/telif metni mevcut.
  357 Cargo kaynağı, dört sabit recipe snapshot ve 742 özgün metin korunur.
- Native rebuild rehberi gerçek derleme ile prebuilt indirmeyi ayıracak şekilde
  netleştirildi; upstream `win.sh` derleme kanıtı değildir. WSL kurulu değil,
  Docker/Podman yok. Önceki kullanıcı kararına göre ortam burada kurulmaz;
  gerçek libvips derlemesi ve yeniden derlenen kütüphaneyle ABI kabulü bekler.
- Güncel EXE/ZIP dosya bazlı üretilecek; teslim kaydı commit/hash ve son arşiv
  kontrollerini ayrıca ekleyecek. Hedef deneysel ön sürüm olsa da **binary yayın
  onayı yok**: native dağıtım incelemesi tamamlanmış sayılmadı.

## GitHub depo adı — 2026-10-09

- Mevcut public depo kullanıcı isteğiyle **LionKing53/ClipBridge** olarak
  yeniden adlandırıldı: https://github.com/LionKing53/ClipBridge.
  GitHub depo kimliği aynı; yeni depo/kaynak dalı oluşturulmadı. Yerel `origin`
  yeni adrese güncellendi ve `git ls-remote` ile erişimi doğrulandı.
- Kaynak çalışma klasörü yerinde; kaynak sürümü 1.2.1, uygulama kodu `e10c40d`,
  önceki yayın `f86b85e`. Kişisel kurulum 1.2.1 ad/dil yaması olarak kalır;
  uygulama veya veriler değiştirilmedi. Bu commit yalnız belge/kayıt içerir.
- Kaynak gizlilik ve diff kontrolleri uygulanır; yayın commit'i dahil erişilebilir
  geçmiş taranır ve uzak commit doğrulanır. Kod değişmediği için uygulama testleri
  tekrarlanmaz. Eski adresli kayıtlar tarihseldir; güncel adres yukarıdadır.
  Temiz Windows/iPhone, libvips ve EXE yayın kapıları değişmez.

## ClipBridge 1.2.1 kaynak yayını — 2026-10-09

- Yayın girdisi `36c342b`; ad değişikliği `fff9c41`, uyumlu yama kodu
  `e10c40d`. Güncel kaynaklar, README, kurulum belgeleri ve ClipBridge adlı
  İngilizce görseller mevcut GitHub deposunun `main` dalına aktarılır.
  Güncel depo URL'si https://github.com/LionKing53/ClipBridge;
  GitHub açıklaması yeni ürün adına uyarlanır. Yayın commit'i Git kaydındadır.
- Bu yayın incelemesinde 13/13 marka/dil/geçmiş testi ve Edge UI geçti.
  Kaynak kapısı 172 metin + 4 hash-pinned PNG / 121 kilit girdisi geçti;
  dört görsel yeniden görsel/gizlilik açısından incelendi. Önceki tam koşu
  156/156 olarak kayıtlı; bu çalışmada tam koşu tekrarlanmadı.
- Son yayın commit'i dahil erişilebilir Git geçmişi push öncesi taranır;
  uzak commit ve dosya ağacı push sonrasında yerel Git girdileriyle doğrulanır.
- Kişisel kurulum önceki sohbetin uyguladığı ClipBridge 1.2.1 ad/dil yaması
  olarak kalır; burada kurulum/veri/kısayol değiştirilmez. Genel EXE/ZIP yayını
  yok. Temiz Windows/iPhone ve libvips yeniden derleme kapıları hâlâ açık.
  Çalışma sonunda kaynak kilidi bırakılır.

## 1.2.1 kişisel ad güncellemesi teslimi — 2026-10-09

- Kaynak/kişisel yama commit'i `e10c40d` (ana ad değişikliği `fff9c41`). Bu
  teslim kaydı programı değiştirmez. Kurulu sürüm **ClipBridge 1.2.1 ad/dil
  yaması**, eski transfer/ağ/veri çekirdeği korunur; genel yeni kurucu değildir.
- 2.229 dosyalı yeni özel yedek SHA-256 ile doğrulandı; erişim kullanıcı,
  SYSTEM ve yöneticilerle sınırlı. 65 korunan veri dosyasının özeti dağıtım ve
  UI kontrolü sonrasında aynı; geçmiş/favori sayıları korunur. CA/hostname,
  erişim anahtarı, ağ/izinler, gelen dosyalar, WebView/tema yerinde kaldı.
- Mevcut hash-pinned WebView2 DLL'leriyle uyumlu 1.2.1.0 launcher derlendi;
  native metadata ve gerçek ClipBridge penceresi doğrulandı. İki sahiplikli
  masaüstü/Başlat menüsü kısayolu ClipBridge adına çevrildi; link dosyalarının
  hash/target/arguments/icon içerikleri aynı. Özel geri alma envanteri var.
- Kurulu tarayıcı kaynaklarında gerçek ClipBridge başlığı ve TR→EN→yeniden
  açılış→TR kontrolü geçti; kişisel içerik maskelendi, pano/izin işlemi yok.
  İlk test monogramın `c/b` harflerini de başlık sanan yanlış selector nedeniyle
  başarısız oldu; selector daraltıldı, tekrar geçti. Uygulama hatası değildi.
- Yeni yama sekiz özgün program girdisini hash-pinned doğrular; otomatik
  üretilen yeni dosya adları da ClipBridge olur. Mevcut dosya/ağ adları veya
  kişisel içerik yeniden yazılmaz. Legacy sentetik HTTP kontrolü geçti.
- Önceki 1.2.0 programına yalnız kod geri alma ve ayrı kısayol-etiketi geri alma
  hazır; özel betiklerin syntax kontrolü geçti, gerçek geri alma çalıştırılmadı.
  Veri yedeği geri yüklenmez, sonraki aktarımlar kaybolmaz. Eski teknik exe/
  görev/mutex/adres/sertifika adları yalnız uyumluluk için kalır (BRANDING.md).
- `e10c40d` sonrası son tam takım **156/156**, atlanan yok; TR/EN Edge UI,
  native derleme/form render ve legacy sentetik HTTP kontrolü geçti. Kaynak
  kapısı 172 metin + 4 PNG / 121 kilit girdisi; son kaynak geçmişi 31 commit /
  531 blob / 31 metadata, özel terimler uygulanmış ve bulgu yok. Sezgisel
  kontrol, tam güvenlik/lisans denetimi değildir; teslim commit'i de taranacak.
  Yeni genel EXE/ZIP paketi üretilmedi; eski 1.1.0 çıktı değişmez.
  Temiz cihaz ve libvips derleme/kabul kapıları açık. GitHub işlemi yapılmadı.

## 1.2.1 ClipBridge adı — 2026-10-09

- Kullanıcı iki dilde tek ad olarak ClipBridge'i seçti. UI/çeviri katalogları,
  native ürün metadata'sı, launcher/kurucu/paket/asset/kısayol adları ve yeni
  kurulumun veri/program kökleri, CLIPBRIDGE ortam değişkenleri, yeni hostname/
  CA/firewall adları güncellendi. Tek ana kaynak yerinde; GitHub URL'si değişmez.
- Eski kişisel adres/sertifika/anahtar/veri/başlangıç ve süreç kimlikleri korunur.
  Uyumluluk istisnaları docs/BRANDING.md'de. Yeni ilk kurucu eski program/veri/
  bakım kilidi varsa durur; yalıtılmış geliştirme eski kişisel kökleri de reddeder.
  Eski protokol başlıkları, tema ve public-CA dosya adı için dar uyumluluk var.
- Dört İngilizce sentetik belge görseli ClipBridge ile yeniden üretildi ve
  incelendi; eski görüntü/hash ve kaynak dosya adları geçmiş denetimine eklendi.
- Son tam koşu **156/156**, atlanan yok. Ek tema/alias ve native eski-kök
  sınırı kontrolleri geçti; kişisel yedek/dağıtım sonucu teslim kaydına eklenecek.
  Edge TR/EN UI, native derleme ve kurucu TR/EN renderleri geçti. Kaynak kapısı
  172 metin + 4 onaylı PNG / 121 kilit girdisi geçti. Bağımlılıklar değişmedi.
- Kişisel ad yaması test/yedek sonrasında uygulanacak; yeni genel kurucu paketi
  henüz üretilmedi. GitHub işlemi yok. Temiz Windows/iPhone ve libvips gerçek
  yeniden derleme kapıları değişmedi; tamamlandı veya yeni yayın yapılmış sayılmaz.

## 1.2.0 kaynak yayını ve gerçek İngilizce görseller — 2026-10-09

- Yayın girdisi: ana kaynak `53d865a`; uygulama/dil teslim kodu `9aae4d2`.
  Kişisel kurulum önceki sohbetin uyguladığı 1.2.0 dil yaması olarak kalır;
  bu yayın çalışması kişisel kurulumu veya verileri değiştirmez.
- README/kurulum belgelerindeki yalnız Türkçe arayüz açıklaması kaldırıldı;
  kalıcı Türkçe/English seçimi ve kaynak sürümü 1.2.0 açıkça belirtilir.
- Dört görsel gerçek Settings → Language → English seçimiyle, yalıtılmış
  sentetik Edge ortamında yenilendi; yeniden açılışta tercih doğrulandı.
  Enjekte edilen çeviri etiketleri kaldırıldı. Her PNG görsel/gizlilik açısından
  incelendi; güncel ve geçmişteki onaylı sürümler ayrı hash'lerle sabitlendi.
- Bu çalışmada 9/9 hedefli dil/geçmiş denetimi testi ve Edge UI kontrolü geçti.
  Önceki tam test sonucu 151/151; bu yayında tam koşu tekrarlanmadı.
- EXE/ZIP yayını veya paket yeniden üretimi yok. Eski genel test paketi 1.1.0;
  temiz Windows/iPhone kabulü ve libvips yeniden derleme doğrulaması bekliyor.
- Yayın hedefi: https://github.com/LionKing53/PanoKopru, `main`.
  Bu belge/görsel commit'i aynı kaynak dalına eklenir; tam kimliği Git kaydından
  izlenir. Kaynak kapısı 170 metin + 4 PNG / 121 kilit girdisi geçti.
  Girdi geçmişi `53d865a`: 28 commit / 411 blob / 28 metadata, bulgu yok;
  özel terimler uygulanmıştır. Son belge/görsel commit'i de push öncesinde
  aynı denetimden geçirilir. Çalışma sonunda kilit bırakılır.

## Dil güncellemesi teslimi — 2026-10-09

- Dil uygulama kaynak commit'i: `9aae4d2c225665477150eea76f113151ebfb080e`.
  Ana uygulama değişikliği `2848361`; USB etiket düzeltmesi `bf04871`; son
  commit mevcut SDK'ya bağlanan kişisel uyumlu launcher üretimini tamamlar.
  Bu teslim kaydının sonraki commit'i program kodunu değiştirmez.
- Kişisel kurulum **1.2.0 dil yaması** olarak uygulandı; eski transfer/ağ/veri
  çekirdeği korunur. Yeni genel kurucuyla yeniden kurulum veya veri göçü yok.
  İlk özel yedek 2.214, ek son durum yedeği 2.223 dosya: SHA-256 doğrulandı;
  erişim yalnız kullanıcı/SYSTEM/yöneticilerle sınırlandı. Özel yollar/manifestler
  Git dışındadır. 65 korunan veri dosyasının özetleri değişmedi; geçmiş/favori
  sayıları aynı. Tema/WebView profili yedeklendi, yerinde tutuldu.
- Kurulu SDK (1.0.4191.47) ve runtime değiştirilmedi. Native launcher'ın assembly
  referansları bu SDK ile doğrulandı; gerçek masaüstü penceresi açıldı. Kurulu web
  kaynaklarında TR→EN→yeniden açılış→TR kontrolü geçti; özel içerik maskelendi,
  gerçek pano/izin/sertifika işlemi çalıştırılmadı. Uygulama Türkçe bırakıldı.
- İlk yeniden açılış doğrulamasında testin kendi HTTP keep-alive bağlantısı
  aktif aktarım korumasına takıldı; test bağlantıları kapatıldı, koruma korundu.
  Daha yeni derleme SDK'sı yerine mevcut hash-pinned SDK'ya bağlanıldı. Bu
  kontroller düzeltilip tekrar geçti; veri sıfırlama/geri yükleme yapılmadı.
- Manuel kod geri alma yolu ve doğrulanmış özgün program dosyaları özel alanda
  hazır. Yalnız programı geri alır; yeni aktarımları/kişisel verileri eski yedekle
  değiştirmez. Gerçek geri alma çalıştırılmadı; üretim otomatik updater açılmadı.
- Tam test koşusu 151/151; hedefli dil/native/uyum testleri 6/6; TR/EN Edge UI,
  native form renderleri, SDK uyumlu derleme ve legacy sentetik HTTP testi geçti.
  Kaynak kapısı 170 metin + 4 onaylı PNG / 121 kilit girdisi; diff temiz.
- GitHub'a push/yayın yok. Önceki 1.1.0 dağıtım paketi güncellenmedi; legacy özel
  yama genel kurulum paketi değildir. Temiz Windows/gerçek iPhone ve libvips
  yeniden derleme kabulü hâlâ açık. Yayın sohbeti README/görselleri gerçek
  İngilizce arayüze göre yenilemeli; yeni 1.2.0 genel paket ayrıca üretilmeli.

## Gerçek TR/EN yerelleştirme 1.2.0 — 2026-10-09

- Merkezi `locales` katalogları; masaüstü, ilk kurulum, sertifika/eşleştirme ve
  telefon rehberleri, native kurulum/kaldırma/launcher/tepsi metinleri çevrildi.
  Ayarlarda kalıcı dil seçimi; eski kullanıcı Türkçe, yeni kurulum sistem dili.
  Tarih/sayı, arama ve ad sıralama seçilen dile uyar. Protokol/kod/içerik sabit.
- Edge TR/EN UI ve 880 px taşma testleri geçti; İngilizce kurulum/ayar görselleri
  yalnız sentetik ve ignored build altında incelendi. Native TR/EN form renderi
  ve kalıcı ayar probe'u geçti; hiçbir kurulum/OS adaptörü çalıştırılmadı.
- Tam test koşusu 151/151 geçti; kaynak kapısı 170 metin + 4 onaylı belge PNG'si /
  121 kilit girdisi geçti. Dil/ad sıralama ve Türkçe büyük harf araması Edge'de
  doğrulandı. Native launcher derlemesi ve legacy yamanın sentetik HTTP
  dil/içerik/yetkilendirme/yerel rehber testi geçti. `git diff --check` temiz.
- Kişisel eski kurulum için hash-pinned dil uyumluluk adaptörü derlendi. Eski
  veri düzeni/aktarım/ağ çekirdeği korunur; yeni sürümün yeniden kurulum/göçü yok.
  Kullanıcı bu dil güncellemesinin yedek sonrası uygulanmasına açıkça izin verdi.
  Özel yedek/doğrulama/dağıtım sonucu ayrıca teslim kaydında belirtilecek.
- Önceki 1.1.0 EXE paketi güncellenmedi. Temiz Windows/iPhone kabulü ve libvips
  gerçek yeniden derleme doğrulaması hâlâ açık. GitHub işlemi yapılmaz.
  Belge görselleri/README yayın sohbetinde yenilenecek. Kaynak commit'i bu
  uygulama değişikliklerinin yerel commit'inden sonra teslim kaydına yazılır.

## README sadeleştirme — 2026-10-09

- Kullanıcı isteğiyle README.en.md kaldırıldı; İngilizce ana belge README.md,
  Türkçe kopya README.tr.md. Türkçe belgedeki İngilizce bağlantısı düzeltildi.
- Aktif kaynak/paket izin listesinden kaldırılan dosya, geçmiş denetiminde
  historicalFiles üzerinden içerik taramasına tabi kalır; Git geçmişi yeniden yazılmaz.
- History-audit hedefli testleri 4/4 geçti. Kaynak/diff kontrolleri ve commit
  sonrası geçmiş kapısı push öncesi çalıştırılır. Uygulama testleri yeniden
  çalıştırılmadı. Paket kaynağı
  a8ea3dc ve kişisel kurulum 1.0.0 değişmedi; güncel kaynak git log -1/origin/main.

## English-first GitHub belgeleri — 2026-10-09

- README.md İngilizce ana giriş; README.tr.md Türkçe kopya. QUICKSTART.md ayrıntılı İngilizce kurulum/kaldırma
  rehberi; QUICKSTART.tr.md Türkçe kopya. Kestirme rehberinde İngilizce önde.
- README ve kurulum rehberinde Mermaid bağlantı/kurulum/aktarım şemaları ve
  dört sentetik İngilizce ekran görüntüsü var. Gerçek HTML/CSS test arayüzü
  kullanıldı; İngilizce etiketler yalnız belge önizlemesine uygulanır. Uygulama
  yerelleştirmesi yapılmadı; kurulu UI Türkçe, kişisel kurulum değişmedi.
- Görseller tek tek incelendi: yalnız DEMO-PC/Demo Home, örnek metin/görsel/PDF;
  kişisel yol, anahtar, sertifika/QR veya gerçek kullanıcı verisi yok. PNG metadata
  engeli ve dosya bazında SHA-256/boyut/ölçü pinleri kaynak/geçmiş denetimine eklendi.
- Bu çalışmada capture-docs.js geçti; history-audit.test.js 4/4 ve Edge UI testi
  geçti. Kaynak kapısı 157 metin + 4 onaylı belge PNG'si / 121 kilit girdisi geçti.
  Belge bağlantı/kod bloğu/UTF-8 kontrolleri ve git diff --check geçti.
  Tam 143 testlik önceki koşu yeniden çalıştırılmadı. Belge commit'i 23fff48
  üzerindeki geçmiş taraması geçti: 22 commit / 357 blob / 22 metadata,
  4 hash-pinned görsel; özel terimler dahil bulgu yok. GitHub Markdown API'si
  README ve rehberi oluşturdu; bir bağlantı ve iki kurulum/aktarım Mermaid bloğu
  korundu. Teslim kaydı sonrasında geçmiş kapısı push öncesi tekrar çalıştırılır.
- Yayımlanan kaynak kimliği için git log -1 ve origin/main esas. Önceki EXE
  paket kaynağı a8ea3dc, kişisel kurulum 1.0.0 (kaynak commit'i bilinmiyor).
  EXE dağıtımı yok; temiz Windows/iPhone ve gerçek native yeniden derleme açık.

## Kaynak GitHub yayını — 2026-10-09

- Kullanıcı yayın sohbetine kaynak deposunu herkese açık GitHub'a yayımlama
  yetkisi verdi. Depo: https://github.com/LionKing53/PanoKopru (public).
  İlk kaynak yayını `b0c3305`; EXE/ZIP release eki yok.
- İnceleme başlangıcı `bfe6a2d`, çalışma ağacı temiz. Kaynak kontrolü bu
  çalışmada yeniden geçti: 152 izinli metin dosyası / 121 kilit girdisi.
- TR/EN README temiz Windows/iPhone kabulünün ve libvips yeniden derleme/
  uyumluluk kontrolünün henüz yapılmadığını açıkça belirtir.
- 143/143 test ve Edge UI önceki geliştirme kanıtıdır; bu belge değişikliğinde
  yeniden çalıştırılmadı. Paket kaynağı `a8ea3dc`, kişisel kurulum mevcut 1.0.0;
  kurulu kaynak commit'i bilinmiyor. Kurulum/veri değişikliği yok.
- İlk push öncesi `b0c3305` üzerinde kaynak kontrolü ve erişilebilir geçmiş
  taraması geçti: 20 commit / 334 blob / 20 metadata, bulgu yok; yerel özel
  terimler uygulandı. Ek token/URL/tailnet örüntü kontrolündeki 5 blob eşleşmesi
  incelendi: yalnız sentetik test verileri. İzin listesi 152 Git dosyasıyla birebir
  aynı; Git yazar/committer metadata'sı kişisel e-posta içermez.
- Public depo oluşturuldu ve `main` Git geçmişi `origin` üzerine gönderildi.
  Bu teslim kaydı ayrıca commit edilecek; kesin güncel kaynak kimliği `git log -1`
  ve uzak `main` ile doğrulanır. Paket kaynağı hâlâ `a8ea3dc`.
- Denetim sezgiseldir; binary dağıtım/lisans, libvips gerçek yeniden derleme ve
  temiz Windows/iPhone kabulü tamamlanmış sayılmaz. Testler yeniden çalıştırılmadı.
- Aşağıdaki "yayın yapılmadı/onay yok" ifadeleri önceki paket teslimlerinin
  tarihsel kaydıdır. Kaynak yayını izni, binary dağıtım onayı değildir.

## Güncel paket teslimi — 2026-10-09

- Paket kaynak commit'i: `a8ea3dc9b43064217aea1ccfc888bb7e3294dcdf`.
  Sonraki teslim kaydı değişiklikleri bu paketin kaynak kimliğini değiştirmez.
- Güncel çıktı: `build/candidate-57c8acb7-9b7c-4e73-9f38-7d95b81fcb12/`.
  `PanoKopru-1.1.0-win-x64-test.zip`: **280.046.326 bayt**, 1.407 girdi.
  SHA-256: `eabd9b845cba815a135a0223968a9d8e851a58dbca8ad2007701376ad9a2e2b9`.
- Setup SHA-256: `4d9dc4f5447e098b027cfffd61ea154ed50a5aa75658fc6aa05b36d68dc2b1a1`.
  Manifest SHA-256: `caead6a36f7bc101526dc6fb034bc4d62e0dda8617a6ca07ec5b2137da5d8db3`.
  1.402 payload dosyası ve 89 üretim bağımlılığı. Setup ve uygulama derlendi;
  imzalama, çalıştırma veya kurulum yapılmadı. EXE yanında payload gerekir.
- Kaynak companion: `build/native-sources-10daa8f6-7f0a-483f-8dee-02b7c5d5ad92/`
  içindeki `PanoKopru-sharp-0.35.5-sources.zip`, **227.427.285 bayt**.
  SHA-256: `fb12ba7b210e5e048a2b2a57200fb40c156c06059207286c15f83bc89ac300ab`.
  Aynı ZIP kurulum payload'ının `sources/` bölümünde de bulunur; 742 özgün
  lisans/telif/yazar metni `review/NATIVE-NOTICES.txt` içinde teslim edilir.
- Companion içindeki 389 kaynak/tarif arşivi checksum ile yeniden doğrulandı.
  Kurulum ZIP'inin 1.407 girdisinin tamamı yeniden okunup dosya hash'leriyle
  karşılaştırıldı; tekrar/yabancı yol ve kaynak/runtime koruma ayrımı geçti.
  Özel terim taraması geçti. Kaynak geçmişi 18 commit / 326 blob / 18 metadata
  taramasında bulgu yok; üretim npm audit 0 bilinen açık. Tam test 143/143 ve
  Edge UI geçti. Bunlar gerçek cihaz veya gerçek native yeniden derleme değildir.
- Önceki 52 MB paket tarihsel çıktıdır; yeni kaynak teslimini içermez.
  Yayın sohbeti güncel 280 MB paketi ve companion'ı birlikte incelemelidir.

### Ayrı ortam için kalan doğrulama

Kullanıcının kararıyla gerçek libvips derlemesi ayrı ortamda yapılacak. Pinli
tariflerdeki bütün bağlı bileşen kaynak/lisans kapsamı, derleme çıktısı ve sharp
ABI/image-decoding testi gözlenmeden dağıtım incelemesi kapatılmaz. Upstream
`build.sh`, SOURCE_DATE_EPOCH için Git metadata kullanır; snapshot arşivleri
`.git` içermez. Ayrı ortamda rehberdeki pinli commit checkout'larını kullanın
veya metadata gereksinimini açıkça sağlayıp kaydedin. Baz imaj/toolchain
sürümlerini ve tarif uyarlamalarını kaydedin; byte-identical derleme iddiası yok.
Yeniden derlenen DLL/addon ile yeni paket üretip hash doğrulaması ve gerçek
görsel işleme çalışmasını ayrıca test edin. Temiz Windows/iPhone kabulü de
kullanıcının önceki kararıyla ertelendi. GitHub yayını yapılmadı; genel yayın
onayı henüz verilmedi. Kişisel çalışan kurulum değiştirilmedi.

## Native kaynak ve yeniden paketleme — 2026-10-08

- 28 native kaynak arşivi upstream MXE/libvips SHA-256 değerleriyle; librsvg'nin
  orijinal Cargo.lock dosyasındaki 357 crate checksum'larıyla indirildi/doğrulandı.
  Fontconfig için aynı hash'li MXE aynası; mozjpeg için doğru commit tarball'ı
  kullanıldı. İlk yanlış arşiv hash'i ve HTTP 406 başarısızlıkları atlatılmadı.
- libvips-Windows, MXE, sharp ve sharp-libvips'in dört tam/pinli kaynak-tarif
  snapshot'ı ve upstream patch'leri kaynak paketinde tutuluyor. 742 özgün lisans/
  telif/yazar metni toplandı; test/opsiyonel kaynakları da içeren üst kümedir.
- `--native-source-directory` kaynak ZIP'ini ve lisans bildirimlerini mühürlü
  payload'a ekler. `--native-library-directory` yalnız yeni adayın üç izinli x64
  DLL/addon dosyasını değiştirip yeni hash'lerle kurucu üretir. Kurulu dosya
  doğrulaması kapanmaz; yayıncı anahtarı gerekmez; kişisel kurulum değişmez.
- Hedefli üç test geçti: checksum/cache/yönlendirme; yeni paket hash doğrulaması;
  yanlış mimari/EXE/link/yabancı yol reddi. Gerçek DLL çalıştırma testi değildir.
- Son tam koşu: **143/143 test**, Edge UI ve **152 kaynak / 121 kilit girdisi**
  kapısı geçti. Kaynak teslimi güncel paket üretiminde ve ZIP okumada doğrulandı.
- Kullanıcı **gerçek native yeniden derlemeyi ayrı ortamda doğrulamayı seçti**.
  Bu bilgisayara Docker/WSL kurulmadı. Kaynak toplama tamamlandı; gerçek derleme,
  ABI ve tüm bağlı bileşen kaynak kapsamı ayrı incelemede doğrulanmalı.
- Rehber: `docs/NATIVE-REBUILD.md`. Önceki eksik kaynak/değiştirme yolu kaydı
  tarihsel kaldı; bunların uygulaması artık var. Genel yayın onayı verilmedi.

## Önceki paket kaydı — 2026-10-08 (tarihsel)

### Üretilen dosyalar ve kontrol kanıtı

- Paket kaynağı: `32558660ed4c63e1d634bd868f27d200ad5f64a8` (temiz commit).
  Sonraki değişiklikler kabul erteleme/teslim/lisans inceleme kayıtlarıdır;
  paketin kaynak kimliğini değiştirmez. Nihai HEAD için `git log -1` kullanın.
- Çıktı: `build/candidate-970263a0-b4f2-4577-b8f3-ba7bd8a1af64/`.
  `PanoKopruSetup.exe` tek başına taşınmaz; yanındaki `payload` gerekir.
- ZIP: `PanoKopru-1.1.0-win-x64-test.zip`, **52.444.014 bayt**, 1.398 girdi.
  SHA-256: `3f726e18bbf99c6515243ca6567b5c4ed4274ca2b9685ea1bd9313d22f7c31b3`.
- Setup SHA-256: `8953ebdb657b2996c406627d500094d7c5c446815cab239fd1cac040482a5f95`.
- Payload manifest SHA-256:
  `7f44c9f73671cb1d43b8bacd2923d73a9cac6428515ffe64ad491ef2d74b5346`.
  1.393 dosya, 89 üretim bağımlılığı. Kaynak snapshot koruması var; runtime
  koruması yalnız açık test-build politikasıyla dışarıda bırakılmıştır.
- Tam native ve Setup derlendi. ZIP yeniden açılıp bütün girdiler kaynak dosyayla
  SHA-256 karşılaştırıldı; tekrar ad/yol kontrolü ve koruma ayrımı geçti.
  Özel terim taraması ikili/metin paket girdilerinde bulgu vermedi.
- 2026-10-08 üretim npm audit: **0 bilinen açık**. Kaynak kapısı 146/121 geçti.
  Paket kaynak geçmişi: 16 commit, 309 blob, 16 metadata; sezgisel gizlilik taraması
  özel terimler dahil geçti. Bu kapsamlı güvenlik/hukuki onay değildir.
- Kurucu **imzasızdır**, çalıştırılmadı/kurulmadı. Cihaz kabulü ertelendi.
  Paket hâlâ özel inceleme/test çıktısıdır; genel yayın onayı yoktur.

Kalan somut yayın engeli: `THIRD-PARTY-NOTICES.md` içindeki native karşılık
kaynakları/eksiksiz lisans metinleri ve doğrulanmış yeniden derleme/değiştirme
yolu. Mevcut hash doğrulama değiştirilmiş DLL'yi reddettiği için basit DLL
değiştirmenin desteklendiği söylenemez. İlgili kaynak sağlama incelemesi
tamamlanmadan bu ZIP halka açık yayın adayı olarak onaylanmamalıdır.

Kullanıcı ayrı Windows/iPhone kabul testini erteledi ve EXE/paketin tamamlanmasını
istedi. Gerçek temiz kurulum testi **ertelendi; geçmedi**. Kendi çalışan kişisel
kurulumunda yeni ev ağını arayüzden eklediğini ve aktarımın çalıştığını bildirdi;
bu 1.1.0 kurucusunun kabul kanıtı değildir. Kişisel kurulum yine değiştirilmedi.
Sürümün kararlı/genel yayın onayı hâlâ verilmedi. Aşağıdaki ayrı cihaz hazırlama
planı bu kararla ertelenmiştir; yeni cihaz beklemek paket derlemesini engellemez.

## Güncel kapsam — 2026-10-07 — 1.1.0 özel kabul adayı

Bu bölüm aşağıdaki tarihsel kayıtların önündedir. Kullanıcı ilk kullanılabilir
sürümü **yalnız temiz kurulum** olarak daralttı. Güncelleme, üretim rollback'i ve
legacy veri göçü sonraki sürüme ertelendi; deneysel motorlar kullanıcı akışına
bağlanmadı. Kişisel 1.0.0 kurulumuna dokunulmadı. GitHub işlemi yapılmadı.

- Dört bulgu düzeltildi: kapanışta HTTP/asenkron kurulum işlerini bekleme ve
  geç listener açılmasını önleme; yarım kurulumda izin temizliği; favori/temizlik
  sıralaması; birden çok ağda gerçekten Windows izni olan ağı seçme.
- Eski local-setup sayfasında Tailscale gerekliliği ve otomatik yol seçimi
  beklentisi kaldırıldı. Yol seçimi hâlâ manuel.
- Explicit `build:test-package` yalnız runtime payload'ında checkout korumasını
  dışarıda bırakır; kaynak ve kaynak snapshot'ı korumalı kalır. `build:setup`
  manifest hash'ine bağlı kurucuyu derler; `package:test` özel kabul ZIP/SHA üretir.
- Aynı dış kurucuda güvenli kaldırma: tam durdurma, native süreç kilitlerini tutma,
  sahiplikli firewall/kısayol/program temizliği. Veri ve CA korunur. UAC iptalinde
  program kalır; ağ profili/Tailscale değişmez. Kısmi dosya silinmesinde bakım
  kilidi kalır. Windows Ayarlar kaldırma kaydı yok; aynı Setup saklanmalı.
- Paket/uygulama/kurucu sürümü 1.1.0 (Windows dört parçalı metadata 1.1.0.0),
  veri şeması 1. API/kestirme yolları değişmedi. Mevcut program veya veri varsa
  ilk kurucu durur. Kaldırma sonrası korunan veriyle yeniden kurulum desteklenmez.
- TR/EN adım adım rehber ve gerçek cihaz kabul listesi: docs/QUICKSTART.md.
- Otomatik doğrulama: **140/140 test**, Edge UI ve **146 kaynak / 121 kilit girdisi**
  kapısı geçti. Son üretim npm audit: **0 bilinen açık**. Tarama sharp 0.35.4 için
  yeni GHSA-wq5f-xc86-pv6w uyarısı buldu; sharp **0.35.5** olarak sabitlendi ve
  temiz npm ci sonrası bütün testler tekrar geçti. Gerçek native/UAC/firewall/iPhone
  kabulü **yapılmadı**. Kullanıcı ayrı bilgisayar/telefonu paket sonrası hazırlayacak.

Yayın engelleri: gerçek temiz Windows + iPhone temel kabulü; sharp/libvips'in
tam karşılık kaynak/build/yeniden bağlama yükümlülüklerinin dağıtıma göre kapanması;
nihai paket ve görsel gizlilik incelemesi. Toplanan bildirimler/SBOM lisans onayı
değildir. Sadece bu özel test paketi için derleme yapılıyor; genel yayın onayı yok.

Paket kaynak commit'i ve SHA-256, derleme tamamlanınca ayrı teslim kaydıyla
eklenecek. Aşağıdaki 1.0.0/korumalı aday kayıtları tarihsel kanıtlardır.

Güncelleme: 2026-10-06. **Geliştirme sürümü; genel yayına hazır değil.**
A tamamlandı. B–D çekirdekleri ilerledi; üretim entegrasyonu ve kabul kapıları açık.

## Sürüm ve sahiplik

- Tek kaynak: `%USERPROFILE%/source/PanoKopru`.
- Son adımlar: `97dfd17` doğrulanmış native derleme; `0124d43` korumalı aday paket;
  `0003fc6` sahiplikli ZIP temizliği; `0c884b3` kontrollü durdurma;
  `b440145` kurulu açılış, kilit kurtarma ve güvenli hata sözleşmesi;
  `fd00755` korumalı bağımsız ilk kurucu.
  Teslim commit'i için `git log -1`, değişiklikler için
  `git status --short` esas alınır.
- Paket `1.0.0`, launcher `1.0.0.0` miras numaralardır; yeni genel yayın yok.
- Kullanıcı proje lisansını **GPL-3.0-or-later** seçti. LICENSE, paket metadata
  ve README lisans bildirimleri eklendi. Nihai Windows paketindeki üçüncü taraf
  bileşenler için lisans uyumluluğu ayrıca kontrol edilecek.
- Logo bu proje için asistan tarafından üretildiğine ve dışarıdan alınmadığına
  ilişkin kullanıcı beyanı ASSET-PROVENANCE.md'de; bağımsız hak garantisi değil.
- Kişisel kurulum `%LOCALAPPDATA%/Programs/PanoKopru`, mevcut 1.0.0. Kurulu
  kaynak commit'i bilinmiyor. Yeni kaynak kurulu programa uygulanmadı.
- Veri göçü yok; kurulu veri hâlâ `app/.clipboard-bridge` altında. Yeni tasarımın
  hedefi `%LOCALAPPDATA%/PanoKopru`.
- Yerel kesin yollar, özel terimler ve başlangıç SHA-256'ları yalnız `.local/`.
- Geliştirme ana sohbette, yayın incelemesi ayrı sohbette. Uzak depo yok; push,
  yayın, kurulum/kaldırma, kişisel süreç yeniden başlatma yapılmadı.

## Tamamlanan kaynak işleri

- Kurulum kaydı ve paket hash/env sınırlarını doğrulayan native açılış; eksik
  WebView2 Runtime için onaylı resmi sayfa yönlendirmesi; backend başlamazsa boş
  pencere açmama. Kaynak/aday koruması korunur.
- Bağımsız ilk kurucu: pinli payload doğrulama, mevcut program/veriyi reddetme,
  özel staging/ready kurulum kaydı, atomik etkinleştirme ve isteğe bağlı kullanıcı
  kısayolları. Windows adaptörü ve iptal destekli Forms penceresi kaynakta var;
  gerçek kurulum çalıştırılmadı. Korumalı adaylar bilerek kurulamaz. Ayrıntı:
  docs/FIRST-INSTALL.md. Güncelleme veya veri geçiş aracı değildir.
- Onaylı `--recover-lock`: mevcut veri kimliği ve dosya sahiplik kaydı, ölü PID
  kontrolü ve acquire/release/recovery kilitlemesi. Canlı/yeniden kullanılmış PID,
  bozuk/yabancı kayıt veya kritik-bölüm kalıntısı otomatik silinmez. Veri restore yok.
- API/desktop yakalayıcılarında ham hata metni sızıntısı kaldırıldı; güvenli kod ve
  Türkçe mesaj. Pano okuma/yazma/süre, UAC iptal/süre/başarısızlık, ağ değişimi,
  sertifika/disk/bağlantı ayrımı. Pano PowerShell yardımcısı 30 saniye ve 128 MiB
  kodlanmış çıktı ile sınırlandı; stderr alınmaz. Tanılamaya yalnız izinli kod yazılır.
- Bütün erişilebilir Git geçmişi için salt okunur `check:history` kapısı; geçmişte
  kalıp son dosyadan silinmiş sırları da yakalayan sentetik test. Bu sezgisel araç
  nihai arşiv/QR/görsel ve kapsamlı gizlilik incelemesinin yerine geçmez.
- Launcher/Node kontrollü durdurma bağlandı: ebeveynin sahip olduğu stdin pipe,
  ebeveyn kapanınca temiz çıkış, aynı cleanup promise'i, kullanıcıya özel durdurma
  olayları, tray tam durdur ve `--stop`. PID/isimle kill yok; takılan çocuk varken
  sahiplik bırakılmaz. Altı sentetik kontrol testi ve tam native derleme geçti.
  Gerçek native start/stop/ACL/zaman aşımı kabulü yapılmadı; kurucu entegrasyonu değil.
- İzin listeli mühendislik adayı üreticisi eklendi: temiz commit zorunluluğu,
  yeni üretim bağımlılık kurulumu, tüm izinli kaynakların snapshot'ı, bileşen/lisans
  envanteri, manifest hash'i ve SOURCE-CHECKOUT koruması. Dört dosya-politikası
  testi geçti. `0124d43` kaynak commit'inden ilk gerçek aday üretimi geçti:
  1.358 dosya, 89 üretim bağımlılığı; tam manifest/hash doğrulandı. Bu aday sonraki
  kaynak değişikliklerini içermez ve kurucu değildir.
- Çoklu dosya ZIP'leri benzersiz, instance sahiplikli outbox klasörlerine alınır.
  Normal bitiş, tür sorgusu, history hatası ve stat hatasında temizlenir; başlangıçta
  yalnız 24 saatten eski kendi kalıntıları silinir. Asıl dosya/eski sahipsiz ZIP,
  başka instance ve bağlantılı klasörler korunur. Yedi yeni test geçti.
- Sabit hash'li resmi Node/SDK indirme, sınırlı ve sahiplikli cache, seçilmiş
  arşiv girdilerini doğrulayarak çıkarma ve Node yayıncı imzası kontrolü eklendi.
  Tam C#/WebView2 uygulaması temiz girdilerle derlendi. Çıktı yalnız derleme
  kanıtıdır: imzasız, SOURCE-CHECKOUT korumalı; çalıştırılmadı veya kurulmadı.
  İlk doğrulama 94/94 test, Edge UI ve native derleme geçti.
- İlk kurulum önkontrol karar motoru: doğrulanmış paket, Node/WebView2/platform,
  ayrı ve var olmayan hedefler, aynı diskte toplanan alan ihtiyacı, portlar,
  varsayılan kapalı başlangıç tercihi, süre sınırlı ve hassas bilgi sızdırmayan
  sonuçlar. On bir motor testi. Kurucu/üretim entegrasyonu yok;
  `productionReady: false` değişmez. Ayrıntı: docs/INSTALL-PREFLIGHT.md.
- Gerçek Windows gözlem adaptörü, yalnız doğrulanmış development/test context'i:
  WebView2 registry, OS mimarisi, geçici hedeflerde dosya oluşturmadan erişim/disk
  bilgisi ve hash'i doğrulanmış adayın PE sürüm bilgisi. Aday çalıştırılmaz.
  Kapsam dışı yollar/portlar, junction ve production context reddedilir. Yönetici
  gözlemi normal kullanıcı yerine kabul edilmez. Yalnız IPv4 loopback port testi;
  gerçek LAN/IPv6/kurucu kabulü değildir.
- Node/C#/PowerShell ortak runtime sözleşmesi; açık mod/veri kökü/portlar, korunan
  kişisel kök reddi, instance kimliği ve kilidi. Eksik test adaptörü gerçek sisteme
  düşmez. Şema 1, unversioned migration gereği ve yeni şema reddi.
- Bütün Node başlatma/kapatma ve kısmi port çakışması temizliği yalıtılmış testte.
  Kaynak üretim koruması hâlâ etkin; native test startup da kapalı.
- Copy-only offline göç motoru: açık durdurulmuş/aynı hesap onayı, özel ACL
  adaptörü zorunluluğu, hash doğrulanmış yedek ve staging, iç geçmiş yol düzeltme,
  eşzamanlı eski veri değişimini reddetme. Orijinali silmez.
- İlk kurulum denetleyicisi ve desktop sihirbazı: canlı ağ seçimi, süreli yalnız
  public CA HTTP indirme, parmak izi + elle güven onayı, ardından HTTPS ve yerel
  pairing QR. Üretim composition kodu var; gerçek Windows/iPhone'da çalıştırılmadı.
- Windows izin temizliği: önce uygulama izni kapalı, sonra UAC ile yalnız
  adı/grubu/runtime hedefi eşleşen eski/yeni kurallar. İptalde kapalı kalır;
  profil ve Tailscale değişmez. Sahte işlemler/yüklem testleri; gerçek firewall yok.
- Depolama ekranı, varsayılan süresiz saklama, onaylı yeni yönetilen inbox
  temizliği, favori/harici dosya koruma, aynı instance'ın eski upload temizliği.
- Tanılama alan izin listesi, yerel aktarım etiketi, hassas native exception
  metinlerini loglamama, temel kararlı hata kodları.
- **Yalnız yalıtılmış** release-store çekirdeği: manifest sürüm/commit/schema ve
  dosya hashleri, izin listesi, staging/journal/active pointer, açık recovery ve
  veriyi geri yüklemeyen rollback. Üretim bağlamını reddeder; gerçek updater değil.
- brace-expansion 5.0.9 → 5.0.12. Temiz bağımlılık kurulumu, kaynak-kilidi SBOM,
  envanter ve lisans/bildirim metni toplayıcı.
- AGENTS/README/CHANGELOG ve mimari, yaşam döngüsü, TR/EN kestirmeler, sorun
  giderme, lisans kanıtı ve kabul matrisi güncellendi.

## Son geliştirme doğrulaması — 2026-10-06 — ilk kurucu

- `npm.cmd test`: **132/132 geçti, 0 atlanan**; Edge headless UI geçti.
- Kaynak kapısı **140 izinli dosya / 121 kilit girdisi**. Yeni bağımlılık yok.
- Dokuz testlik derlenmiş kurucu harness'i yalnız geçici sentetik dosyalarda
  çalıştı: ilk kurulum, mevcut hedef/veri, bozuk kaynak, aktivasyon yarışı,
  iptal, kısmi kısayol hatası, junction ve yabancı kilit. Gerçek Windows adaptörü,
  ACL/COM/başlangıç, üretim portları ve uygulama çalıştırılmadı.
- Temiz `fd00755076c7cdf659534d71082c7cc42ef76f95` commit'inden tam native uygulama,
  yeni korumalı aday ve bağımsız `PanoKopruSetup.exe` **başarıyla derlendi**.
  Aday: **1.386 dosya, 135.959.405 payload baytı, 89 üretim bağımlılığı**.
  Manifest SHA-256: `f5c05399e16df77b8f65d6e4f19c87bf3724c056fcdf437e01bdf7d84d0c896a`.
  Kurucu SHA-256: `5353e7c534b988c50c4b7962f858b8b731d8d766bd0ed877ba7e170bafe6dc9e`.
  Yerel kanıtlar: `build/candidate-6868216a-c53e-4b36-9ccf-56e2de81214a/`
  altındaki `candidate-evidence.json` ve `setup-build-evidence.json`.
  Kurucu imzasızdır, **çalıştırılmadı** ve korumalı payload'ı kuramaz. Kullanıcıya
  verilecek çalışabilir kabul paketi yok. Bu sonraki belge kaydı adayın kaynak
  commit'ini değiştirmez; derleme başarıları gerçek kurulum kabulü değildir.
- `fd00755` üzerindeki `check:history`: **13 commit, 272 blob, 13 metadata**,
  özel yerel terimler dahil bulgu yok. Yalnız o andaki referansların kanıtıdır;
  sonraki commit'ler yayın öncesinde yeniden taranmalı. Kapsamlı gizlilik incelemesi
  yerine geçmez. Çalışma ağacı/whitespace kapısı geçti.
- Önceki temiz `b440145f303ef897a7632e1596e60baf98a48971` aday üretimi geçti:
  **1.379 dosya, 135.910.893 payload baytı, 89 üretim bağımlılığı**.
  Manifest SHA-256: `4821ace4db838690fe11151ab3842e93ca7c2b9d017b93016fae9352b441c2d5`.
  Yerel kanıt: `build/candidate-6aba98a7-2d02-4759-99f8-79d66f8e06ea/candidate-evidence.json`.
  Bu aday ilk kurucu değişikliklerini içermez; kurucu/uygulama çalıştırılmadı.

## Önceki geliştirme doğrulaması — 2026-10-06 — açılış/kurtarma

- `npm.cmd test`: **123/123 geçti, 0 atlanan** (önceki 111'e 12 yeni test).
- Edge headless UI geçti; tam C#/WebView2 native derleme geçti. Native uygulama
  veya kurucu çalıştırılmadı. Son derleme çalışma ağacı hash'leriyle kaydedildi;
  temiz commit'ten dağıtım paketi kabulü değildir.
- Kaynak kapısı **133 izinli dosya / 121 kilit girdisi**, PowerShell AST ve
  `git diff --check` geçti. Yeni bağımlılık eklenmedi.
- `npm.cmd audit --omit=dev --json`: **0 bilinen npm üretim açığı**. Node/SDK/native
  bileşenlerin bütünü veya gelecekteki açıklar hakkında güvenlik garantisi değildir.
- İlk geçmiş taraması değişiklik öncesi 11 commit, 212 blob ve 11 metadata
  nesnesinde bulgu üretmedi; Git dışı özel terimler uygulandı. Bu sayı yeni
  değişikliklerin commit edilmeden tarandığı anlamına gelmez; her yayın öncesi
  güncel commit üzerinde tekrar çalıştırılmalıdır.
- İlk dar test koşusunda eski 500 beklentisi yeni `tailscale_unavailable`/503 ile
  uyuşmadı; beklenti güvenli kodu da denetleyecek şekilde güncellendi. İlk UI
  koşusundaki eski generic iptal fixture'ı yeni typed hata sözleşmesine geçirildi.
  Son dar/tam/UI koşuları geçti; gerçek Windows hatası düzeltilmiş gibi sunulmaz.
- README/TR-EN, aktarım/depolama sınırları, test/kabul ve yaşam döngüsü belgelerinin
  eski “native derleme yok / saklama ve geçici temizlik yok / lisans seçilmedi”
  ifadeleri düzeltildi. Başlatıcı sözleşmesi docs/INSTALLED-LAUNCH.md'de.
- Kurulu kişisel uygulama/veri, ağ izinleri/CA, kestirmeler ve GitHub değişmedi.
  **İlk kurucu, üretim updater/rollback/kaldırıcı ve gerçek cihaz kabulü bitmedi.**

## Önceki geliştirme doğrulaması — 2026-10-03

- `npm.cmd test`: **111/111 geçti, 0 atlanan**. Son eklenen kapsam: 7 indirme,
  4 paket dosyası politikası, 7 outbox temizliği, 6 sahiplikli durdurma testi.
- Edge headless UI, tam C#/WebView2 native derleme, **123 izinli kaynak / 121 kilit
  girdisi** statik kapısı ve whitespace kontrolü geçti. Native uygulama açılmadı.
- Derlenmiş kontrol harness'i yalnız sentetik Node çocuğunu başlatıp stdin ile
  durdurdu; gerçek clipboard/network/CA adaptörü veya kişisel süreç kullanılmadı.
- Güncel mühendislik adayı `0c884b3e7f18922af24b96752fdbd68bf2369c54` commit'inden
  temiz çalışma ağacıyla yeniden üretildi: **1.367 dosya, 135.829.847 payload baytı,
  89 üretim bağımlılığı**. Bütün dosyalar manifest/hash kontrolünden geçti.
  Manifest SHA-256: `8034f3e88408a04e2f189ee4997d63e2090cca595923808fb4b080ddb5e5507a`.
  Yerel kanıt: `build/candidate-057fc241-d79f-443a-b15d-ad36af6887d6/candidate-evidence.json`.
  Bu kaydın eklendiği sonraki belge commit'i paketin kaynak commit'i değildir.
- Son tam takım tekrarında da **111/111** geçti. `npm.cmd audit --omit=dev --json`
  üretim npm bağımlılıklarında **0 bilinen açık** bildirdi; Node/SDK/native bileşenlerin
  bütün güvenlik denetimi değildir ve sonuç zaman bağımlıdır.
- Nihai son kullanıcı kurucusu veya genel yayın hazır değil. Adaydaki kaynak
  koruması kaldırılmadı, exe çalıştırılmadı; kişisel kurulum/veri ve GitHub değişmedi.

## Önceki Windows gözlem adaptörü sonucu — 2026-10-03

- İlgili testler **19/19** geçti (11 karar motoru + 8 Windows/port adaptörü).
- `npm.cmd test`: **87/87 geçti, 0 atlanan**; tam takım bir kez daha tekrarlandı
  ve geçti. Önceki tabana 9 test eklendi.
- Edge headless UI testi, **105 izinli kaynak / 121 kilit girdisi** kaynak kapısı
  ve `git diff --check` geçti. Bu adımda bağımlılık kurulumu/audit tekrarlanmadı;
  bağımlılıklar, paket sürümü ve lisans seçimi değişmedi.
- Normal kullanıcı oturumunda gerçek salt okunur registry/disk/erişim gözlemi
  doğrulandı. PE/önkontrol birleşimi sentetik derlenmiş aday ve sentetik WebView
  sürümü kullandı; aday çalıştırılmadı. Kurulu uygulamanın dosyaları okunmadı.
- İlk yeni test koşusunda 6 fixture oluşturma hatası oluştu: sahte profil test
  veri kökünün içine konulmuştu; ortak runtime koruması doğru biçimde reddetti.
  Fixture kardeş profil/çalışma kökü kullanacak şekilde düzeltildi; koruma
  gevşetilmedi. Son ilgili ve tam koşular geçti.
- Önceki 853 saniyelik koşudaki RTF/yükleme hataları bu adımın iki tam koşusunda
  tekrarlanmadı; kök nedenlerinin çözüldüğü iddia edilmiyor, takip notu korunuyor.
- Yeni yardımcı dışında UAC/firewall/ACL/CA/kurucu işlemi çalıştırılmadı; kişisel
  kurulum, veriler ve kestirmeler değişmedi. GitHub işlemi yok.

## Önceki önkontrol adımı doğrulaması (`0df0571`)

- Önkontrolün 10/10 testi geçti; geçici paketler ve sahte OS gözlemleri kullanıldı.
- `npm.cmd test`: son koşuda **78/78 geçti, 0 atlanan**. Ardından tam takım iki
  kez daha çalıştırıldı ve ikisi de geçti (bu adımda 10 yeni test).
- Bir ara koşu yaklaşık 853 saniye sürdü ve mevcut RTF/RTFD ile büyük yükleme
  testlerinden dördü başarısız oldu (422 ve ECONNRESET). Nedeni doğrulanmadı;
  son üç tam koşunun geçmesi bu önceki hataları açıklamış veya gidermiş sayılmaz.
  Kabul öncesi test güvenilirliği takibinde tutulmalı; ilgili üretim kodu bu
  adımda değiştirilmedi.
- `npm.cmd run check:source`: **100 izinli kaynak**, 121 kilit girdisi; geçti.
- `git diff --check`: geçti. Bağımlılıklar/sürüm numarası değiştirilmedi;
  bu adımda yeniden npm ci, audit veya bağımlılık raporu çalıştırılmadı.
- Edge headless UI testi yeniden geçti; arayüzde değişiklik yapılmadı.
- Gerçek registry, UAC/firewall, port uygunluk adaptörü veya kurucu çalıştırılmadı.
  Kişisel kurulum/veri okunmadı veya değiştirilmedi; GitHub işlemi yapılmadı.

## Önceki tabanın gerçek test kaydı (`222c14d`)

2026-10-03, Windows x64, Node 24.15.0, npm 11.12.1:

- `npm.cmd ci --ignore-scripts --no-audit --no-fund`: 97 paket temiz kuruldu.
- `npm.cmd test`: **68/68 geçti, 0 atlanan** (45 başlangıç + 23 yeni).
- `npm.cmd run test:ui`: Edge headless başarılı; gerçek clipboard/network/CA
  yok. Kurulum/parmak izi formu ve depolama dahil sentetik arayüz testleri.
- `npm.cmd run check:source`: **97 izinli kaynak**, 121 kilit girdisi; özel
  yerel terim taraması temiz. Tüm Git geçmişi/arşiv/görsel denetimi yerine geçmez.
- `npm.cmd audit --json`: **0 bilinen açık**. Zaman bağımlı; tam güvenlik kanıtı değil.
- `npm.cmd run report:dependencies`: 121 kilit girdisi, 97 kurulu paket,
  100 LICENSE/NOTICE vb. metni. Raporlar ignored build/dependency-review altında.
  Node/WebView2 dahil nihai dağıtım SBOM'u veya hukuki onay değildir.
- PowerShell AST: sözdizimi geçti. Yalnız saf context/ownership yüklemleri test
  nesneleriyle yürütüldü; canlı UAC/ACL/firewall/CA işlemleri yürütülmedi.
- C# yalnız geçici RuntimeProbe.exe olarak derlendi; tam WebView uygulaması değil.
- Onboarding tekil testinin ilk çağrısı ayrıntısız süreç hatası döndürdü; sonraki
  tekil koşu, 5 ardışık tekrar ve tam takımlar geçti. Manuel cihaz kanıtı sayılmaz.
- Kurulu kaynak başlangıç envanteri: **48/48 hash aynı**, eksik/değişen yok.
  Bu yalnız kayıtlı kaynak dosyalarını doğrular; çalışan kişisel veriyi okumadık
  ve özel bir yedekleme/göç yapmış sayılmayız.
- `git diff --check` geçti. Üretim SOURCE-CHECKOUT koruması kaldırılmadı.

## Bitmeyen işler — diğer sohbet bunları tamamlandı saymamalı

1. İlk kurucunun kaynak entegrasyonu var: Node PE/WebView2, normal kullanıcı,
   disk/yazma hakkı ve IPv4 port kontrolü; açık onaylı Runtime indirme sayfası,
   özel staging/receipt ve başlangıç kısayolu. Gerçek ACL/COM/port/Runtime yokluğu,
   kesinti ve native açılış kabulü bekliyor. IPv6/yönlendirilmiş profil/ARM64
   desteklenmiş sayılmaz. Versioned release pointer entegrasyonu da bekliyor.
2. Üretim updater/recovery ve veri koruyan kaldırıcı. İmzalı/pinlenmiş yayın
   metadata'sı, kaynakta bağlanan sahiplikli durdurmanın gerçek kabulü, kesintili ilk kurulum ve stale
   instance kilidi kurtarmanın gerçek native kabulü (onaylı kaynak akışı ve
   sentetik test artık var). Eski tehlikeli kaldırıcı alınmadı; yenisi henüz yok.
3. Gerçek veri göçü için üretim ACL adaptörü, doğrulanmış özel yedek; CA/DPAPI,
   ağlar, geçmiş/favoriler/gelen dosyalar ve WebView temasının kabulü.
4. Standart/farklı yönetici UAC; iptal/zaman aşımı/kısmi başarısızlık; gerçek
   firewall; iki ağ/Public ağ/aktarım sırasında ağdan çıkarma.
5. Tailscale'siz gerçek iPhone sertifika indirme/ayrıntı/parmak izi/güven adımları
   ve iki yönlü metin/fotoğraf/PDF/video. Güncel Apple/iOS ekranları kabul kaydıyla
   doğrulanmalı; eski kişisel testler yeni kaynak kanıtı değildir.
6. Sahiplikli outbox temizliği ve temel API/PowerShell hata ayrımları kaynakta
   tamamlandı. Gerçek disk dolması, pano/izin/süre hata kabulü ve genel doğrulama
   alt durumlarının ayrıntılandırılması bekliyor.
7. Koruma içeren aday Windows paketinin allowlist üretimi ve bağımsız kurucu
   derlemesi test edildi; son kullanıcı
   kurulabilir paket entegrasyonu, bağımlılık/native runtime lisans
   uygunluğu (özellikle LGPL/WebView2), nihai SBOM/bildirimler ve arşiv/QR/görsel
   gizlilik denetimi. Git geçmişi otomatik taraması var, kapsamlı sır/insan incelemesi
   yerine geçmez. Yayına uygun paket veya çalışabilir kullanıcı kurucusu yok.

Ayrıntı: docs/ROADMAP.md, docs/LIFECYCLE.md, docs/ACCEPTANCE.md.
Sonraki mühendislik işi üretim paket/launcher/yaşam döngüsü adaptörleri; ardından
ayrı düzenlenmiş temiz Windows ve gerçek iPhone kabulü. Kişisel kuruluma dağıtım
ayrı açık onay ve doğrulanmış özel yedek gerektirir. İnceleme sohbeti kaynakları
şimdi denetleyebilir, fakat **yayına hazır onayı verilmemiştir**.
