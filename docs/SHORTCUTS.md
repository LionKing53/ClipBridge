# Apple Shortcuts / iPhone kestirmeleri

[Setup guide](QUICKSTART.md) | [Türkçe](QUICKSTART.tr.md)

## Another iPhone or iPad — unreleased source change

After first setup, open Connection → **Connect another device** on a ready,
previously trusted Private network. Approve the narrowly scoped Windows request,
then scan the temporary QR with the new device. Unlike the existing HTTPS guide
QR, this link downloads only the existing **public CA certificate over HTTP**.
It expires after two minutes and never exposes clipboard data, an access key or
a private key. Do not bypass HTTPS certificate warnings.

Compare the downloaded certificate's SHA-256 fingerprint on the device against
the desktop value **before trusting it**. Install the downloaded profile through
Settings → General → VPN & Device Management, then enable full trust in General →
About → Certificate Trust Settings. Root trust extends beyond this application.
Enter the device fingerprint and confirm trust on the desktop. Completion records
your confirmation, not a successful end-to-end test. Run both same-network Shortcuts
on the device to verify transfers. iCloud-synced Shortcuts can be reused if their
endpoint and access key still match. On iPad, AssistiveTouch is an optional trigger.

All devices currently share the same Windows access key and clipboard. The CA is
public server identity; installing it does not issue a device credential. There
is no separate device registration or per-device revocation. Keep Shortcuts with
the Bearer key private. A Tailscale VPN profile is not this local CA certificate.

The temporary listener uses TCP 32148 alongside the existing HTTPS listener on
32147; transfers and identity remain unchanged. The new firewall rule is scoped
to the runtime executable, Private profile, approved interface and LocalSubnet.
It does not change Windows network category. Cancel, timeout and shutdown close
the listener; the owned rule remains until permission cleanup/removal. The legacy
`/local-setup` HTTPS guide remains for already trusted devices. This source change
is not in the published 1.2.2 installer. The owner-authorized legacy compatibility
patch is recorded separately; it is not a general updater or installer acceptance.

## Yeni iPhone veya iPad — henüz yayımlanmamış kaynak değişikliği

İlk kurulumdan sonra önceden güvenilen Özel ağda yerel bağlantı hazırken Bağlantı →
**Yeni cihaz bağla** seçin. Dar kapsamlı Windows iznini onaylayıp geçici QR'ı yeni
cihazla tarayın. Bu bağlantı mevcut HTTPS rehber QR'ından farklıdır: **yalnız mevcut
açık CA sertifikasını HTTP üzerinden** indirir, iki dakika sonra kapanır. Pano,
erişim anahtarı veya özel anahtar sunmaz. HTTPS sertifika uyarılarını atlatmayın.

Güven vermeden önce cihazdaki sertifikanın SHA-256 parmak izini bilgisayardakiyle
karşılaştırın. İndirilen profili Ayarlar → Genel → VPN ve Aygıt Yönetimi'nden yükleyin;
Genel → Hakkında → Sertifika Güven Ayarları'ndan tam güveni etkinleştirin. Kök güveni
yalnız bu uygulamayla sınırlı değildir. Cihazdaki parmak izini bilgisayarda girip
güveni onaylayın. Bu, kullanıcı onayıdır; uçtan uca aktarım doğrulaması değildir.
İki aynı-ağ kestirmesini cihazda deneyin. iCloud'dan gelen kestirmelerin adresi ve
erişim anahtarı eşleşiyorsa tekrar kullanılabilir. iPad'de AssistiveTouch isteğe
bağlı tetikleyicidir. Tailscale VPN profili bu yerel CA sertifikasının yerine geçmez.

Şu anda bütün cihazlar aynı Windows erişim anahtarını ve panoyu paylaşır. Açık CA,
sunucu kimliğidir; yüklenmesi cihaza ayrı anahtar vermez. Cihaz kaydı ve cihaz
başına erişim iptali yoktur. Bearer anahtarı içeren kestirmeleri paylaşmayın.

Geçici indirme TCP 32148'de çalışırken mevcut HTTPS 32147 çalışmaya devam eder;
kimlik ve aktarımlar değişmez. İzin yalnız program, Private profil, onaylı arayüz
ve LocalSubnet kapsamındadır; Windows ağ kategorisini değiştirmez. İptal, süre
dolması ve kapanış dinleyiciyi kapatır; uygulamaya ait kural izin temizliğine veya
kaldırmaya kadar kalır. Eski `/local-setup` HTTPS rehberi güven verilmiş cihazlar
için korunur. Bu kaynak değişikliği yayımlanan 1.2.2 kurucusunda yoktur. Kullanıcı
onaylı kişisel uyumluluk yaması ayrıca kaydedilir; genel güncelleyici veya kurucu
kabul testi değildir.

## English


Create separate local and optional Tailscale send/receive shortcuts. Use your
own pairing endpoint and Bearer key. Never publish pairing QR images. This guide
does not provide a signed importable Shortcut and does not imply automatic sync.

Send: Get Clipboard → Get Contents of URL `/api/v1/clipboard`, POST, Authorization
header, Form body with a **File** field named `content` bound to the Clipboard
action output. Then paste on Windows; use Explorer/Desktop for files rather than
an arbitrary text input.

Receive: GET `/api/v1/clipboard` into a named Content variable. GET `/kind` with
the same authorization, convert that second response to text into a Kind variable.
If Kind equals `image`, save **Content** to Photos. If `file`, Save File with Ask
Where to Save enabled. If `text`, copy **Content** to the iPhone clipboard and
paste manually. Do not confuse the two URL outputs or save the kind label itself.
Do not change the Windows clipboard between the two requests: they are not an
atomic snapshot. Treat unknown kinds/error JSON as failures, not incoming files.

## Türkçe


Bu bir kestirme oluşturma rehberidir; imzalı/import edilebilir kestirme paketi
değildir. iOS arayüzündeki eylem adları sürüme/dile göre değişebilir. Her kullanıcı
kendi eşleştirme ekranındaki adresi ve anahtarı kullanır. Örnek veya başka bir
kullanıcının anahtarını kullanmayın; QR ekran görüntülerini paylaşmayın.

İki yerel kestirme ve istenirse iki ayrı Tailscale kopyası oluşturun. Tailscale
kopyalarında uzak HTTPS adresi ve gerekli bağlan/ayrıl adımları bulunur. Yerel
kopyalar Tailscale başlatmaz. Otomatik yol seçimi veya arka plan pano izleme yoktur.

### iPhone → Windows

1. Panoyu Al.
2. Eşleştirme ekranındaki `/api/v1/clipboard` URL'sinin içeriğini al: **POST**.
3. Başlık: `Authorization`; değer: `Bearer ` ve kişisel eşleştirme anahtarı.
4. İstek gövdesi **Form**. `content` alanını **Dosya** türünde ekleyin; değerini
   ilk Panoyu Al eyleminin çıktısına bağlayın. Elle “Pano” metni yazmayın.
5. Windows'ta Ctrl+V. Dosya/fotoğrafı Dosya Gezgini veya masaüstüne yapıştırın.
   Her uygulamanın metin giriş alanı dosya yapıştırmayı desteklemez.

Fotoğraf yerine `Clipboard <tarih>` yazısı gelmesi, içeriğin dosya yerine metne
dönüştürülmüş olabileceğini gösterir. Eylemin Dosya türünü/çıktı bağlantısını
kontrol edin. Boş görünen alanın bağlı olup olmadığını gerçek testle doğrulayın.

### Windows → iPhone

1. Windows'ta metni veya dosyayı Ctrl+C ile kopyalayın.
2. `/api/v1/clipboard`: **GET**, aynı Authorization başlığı. Çıktıyı
   **Pano İçeriği** değişkenine kaydedin.
3. `/api/v1/clipboard/kind`: **GET**, aynı Authorization başlığı. Bu ikinci
   çıktıyı Metin eyleminden geçirip **Pano Türü** değişkenine kaydedin.
4. Eğer Pano Türü `image` ise **Pano İçeriği** → Fotoğraf Albümüne Kaydet.
5. Eğer Pano Türü `file` ise **Pano İçeriği** → Dosyayı Kaydet; nereye
   kaydedileceğini sor açık olsun.
6. Eğer Pano Türü `text` ise **Pano İçeriği** → Panoya Kopyala. Kullanıcı
   istediği uygulamada yapıştırır. `.txt` dosyasını sırf uzantısından metin saymayın.

Türü kaydetmeye çalışmayın: `image`, `file`, `text` etiketleri içerik değildir.
İki GET arasında Windows panosunu değiştirmeyin; bu API çiftinin atomik snapshot
kimliği yoktur. Tanınmayan tür/hata JSON'u gelirse kaydetmeyin; önce bağlantı ve
yetkilendirme hatasını inceleyin. Arkaya çift dokunma isteğe bağlı kullanıcı ayarıdır.
