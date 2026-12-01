# NovaSoft Ajans

Kocaeli Üniversitesi Teknoloji Fakültesi, Bilişim Sistemleri Mühendisliği Bölümü, TBL303 Web Tasarımı dersi kapsamında hazırlanan kurgusal bir dijital ajans web sitesidir. Projenin amacı, hazır bir responsive şablonu sektöre uygun bir ziyaretçi arayüzü ve içerik yönetim paneliyle özelleştirmektir.

**Öğrenci:** Bersu Demir – 241307014  
**Dönem:** 2026–2027 Güz

- [Canlı site](https://bersudemir.github.io/dijital-ajans-web-projesi/)
- [Yönetim paneli](https://bersudemir.github.io/dijital-ajans-web-projesi/admin/giris.html)

![NovaSoft Ajans ana sayfası](docs/screenshots/ana-sayfa.png)

## Hazır şablon ve özelleştirme

Projede [Bootstrap Admin / HTML](https://github.com/danilo62x/bootstrap-admin-html) adlı MIT lisanslı şablon kullanılmıştır. Şablonun tanıtım sayfası, yönetim paneli, form, tablo, modal ve grafik örnekleri projeye uygun şekilde değerlendirilmiştir.

Orijinal `assets/css/app.css` ve `LICENSE` dosyaları korunmuş, lacivert, indigo ve mint renkleriyle oluşturulan ajans tasarımı `assets/css/custom.css` dosyasında geliştirilmiştir. Hizmet slider'ı, dinamik hizmet ve birim detayları, duyuru içerikleri ve yönetim işlemleri projeye özgü olarak hazırlanmıştır. Sütun ve çizgi grafiklerinde şablonun [SVG grafik örneklerinden](https://github.com/danilo62x/bootstrap-admin-html/blob/main/charts.html) yararlanılmış; halka grafik proje verilerine göre oluşturulmuştur. Ajans ve hizmet illüstrasyonları, depo içindeki yerel SVG dosyalarıdır.

## Site sayfaları

| Sayfa | İçerik |
| --- | --- |
| [Ana Sayfa](index.html) | 5 saniyede ilerleyen, başlangıçta üç hizmet içeren slider, beş duyuru ve genel göstergeler |
| [Hakkımızda](hakkimizda.html) | Kurumsal tanıtım, çalışma yaklaşımı ve uzmanlık alanları |
| [Misyon-Vizyon](misyon-vizyon.html) | Ajansın amacı, hedefleri ve temel değerleri |
| [Hizmetler](hizmetler.html) | Aktif hizmetler, görseller, kapsam ve başlangıç ücretleri; [hizmet detayı](hizmet-detay.html?slug=web-tasarim-gelistirme) |
| [Birimler](birimler.html) | Yazılım, tasarım ve pazarlama birimleri; [birim detayı](birim-detay.html?slug=yazilim) |
| [Duyurular](duyurular.html) | En yeniden en eskiye sıralanan aktif duyurular ve ekleri |
| [Sayılarla Ajans](sayilarla-ajans.html) | Yıllık proje sayıları, hizmet dağılımı ve müşteri memnuniyeti grafikleri |
| [İletişim](iletisim.html) | İletişim bilgileri, Google Haritalar, şikâyet/öneri ve teklif formları |

Tüm ziyaretçi sayfalarında ortak üst menü ve footer kullanılır. Hizmet ve birim alt menülerinden doğrudan ilgili detay sayfalarına ulaşılabilir. Ana sayfadaki duyurular modal pencerede açılır; Daha Fazla bağlantısı duyuru arşivine yönlendirir.

Diğer ekran görüntüleri: [Hizmet detayı](docs/screenshots/hizmet-detayi.png) · [Duyuru modalı](docs/screenshots/duyuru-modali.png) · [Grafikler](docs/screenshots/sayilarla-ajans.png) · [Mobil görünüm](docs/screenshots/mobil-gorunum.png) · [Yönetim paneli](docs/screenshots/yonetim-paneli.png) · [İçerik yönetimi](docs/screenshots/icerik-yonetimi.png).

## Yönetim paneli

- **Demo kullanıcı adı:** `admin`
- **Demo şifre:** `123`

| Ekran | Yapılabilen işlemler |
| --- | --- |
| Genel Bakış | Hizmet, duyuru ve müşteri göstergelerini görüntüleme |
| Hizmetler | Hizmet ekleme, düzenleme, silme, aktiflik ve yerel SVG seçimi |
| Duyurular | Başlık, özet, içerik, tarih, aktiflik ve dosya eklerini yönetme |
| Birimler | Birim adı, açıklaması, görevleri ve uzmanlıklarını yönetme |
| Sayfa İçerikleri | Ana sayfa, Hakkımızda, misyon-vizyon, iletişim ve footer içeriklerini düzenleme |
| İstatistikler | Proje, müşteri, deneyim ve memnuniyet değerlerini düzenleme |

Duyurulara PDF, Word ve resim dosyaları eklenebilir (dosya başına en fazla 256 KB). Dosya içeriğiyle kaydedilen ekler ziyaretçi sayfalarından indirilebilir. Yalnızca dosya adı saklanan eski kayıtlar indirilemez. Yönetim panelindeki değişiklikler aynı tarayıcıda ziyaretçi sayfaları yeniden açıldığında veya yenilendiğinde görünür.

## Kullanıcı akışı

```mermaid
flowchart TD
    V[Ziyaretçi] --> H[Ana sayfa ve menü]
    H --> S[Hizmetler veya slider]
    S --> D[Hizmet detayı]
    D --> T[Teklif formu]
    H --> A[Duyurular ve istatistikler]
    H --> B[Birimler ve kurumsal sayfalar]
    H --> I[İletişim]
    I --> F[Şikâyet ve öneri formu]
    T --> L[(LocalStorage)]
    F --> L
    Y[Yönetici] --> G[Demo giriş]
    G --> P[Yönetim paneli]
    P --> M[İçerik düzenleme]
    M --> L
```

## Teknolojiler ve veri yapısı

| Teknoloji | Kullanım amacı |
| --- | --- |
| HTML5, CSS3 | Sayfa yapısı ve görsel düzen |
| Bootstrap 5.3.3 | Responsive yerleşim, menü, carousel, modal ve form bileşenleri |
| JavaScript ES modülleri | Etkileşimler, form doğrulama ve kayıt işlemleri |
| SVG | Yerel illüstrasyonlar ve istatistik grafikleri |
| LocalStorage | İçerikler, istatistikler ve form kayıtları |
| SessionStorage | Demo yönetici oturum işareti |

Hizmet ve duyuru işlemlerinde model sınıfları kayıtların alanlarını tanımlar; servisler uygulama kurallarını, repository sınıfları ise kayıt işlemlerini yürütür. Ortak işlemler `BaseRepository` sınıfında toplanarak kalıtımla kullanılır. `LocalStorageAdapter`, tarayıcı depolamasına erişimi tek yerde toplar. Diğer içerik modülleri daha doğrudan depolama erişimi kullanır.

```mermaid
flowchart LR
    P[Hizmet ve duyuru sayfaları] --> S[Service]
    S --> R[Repository]
    R --> A[LocalStorageAdapter]
    C[Birimler ve diğer içerikler] --> A
    A --> L[(LocalStorage)]
```

Bu yapı yalnızca tarayıcıda çalışır; sunucu tarafı kodlama veya veritabanı içermez.

## Projeye eklenen özellikler

- Hizmet detayından teklif formuna geçildiğinde ilgili hizmetin otomatik seçilmesi.
- Duyuru eklerinin tarayıcıda saklanması ve indirilebilmesi.
- Yıllık proje sayılarının toplamı ile hizmet dağılımının eşitliğinin kontrol edilmesi ve ortalama memnuniyetin hesaplanması.
- Demo giriş, çıkış ve yönetim ekranlarına erişim kontrolü.

## Yerel çalıştırma

```bash
git clone https://github.com/bersudemir/dijital-ajans-web-projesi.git
cd dijital-ajans-web-projesi
python -m http.server 8000
```

[localhost:8000](http://localhost:8000/) adresinden siteye, [localhost:8000/admin/giris.html](http://localhost:8000/admin/giris.html) adresinden yönetim paneline erişilebilir. VS Code Live Server da kullanılabilir. JavaScript modülleri için dosyalar HTTP üzerinden açılmalıdır.

```text
├── *.html                 Ziyaretçi sayfaları
├── admin/                 Yönetim ekranları
├── assets/
│   ├── css/               Şablon ve özel stiller
│   ├── images/            SVG illüstrasyonlar
│   └── js/app/
│       ├── core/          Başlangıç verileri ve depolama
│       ├── models/        Veri modelleri
│       ├── pages/         Sayfa işlemleri
│       ├── repositories/  Kayıt işlemleri
│       └── services/      Uygulama kuralları
├── docs/screenshots/      Ekran görüntüleri
└── LICENSE
```

## Demo verileri ve sınırlılıklar

NovaSoft Ajans, hizmet fiyatları, istatistikler ve iletişim bilgileri eğitim senaryosuna aittir. Umuttepe Yerleşkesi gerçek bir ajans ofisi değildir. LinkedIn tasarımcının profiline, GitHub proje deposuna yönlendirir.

- İçerikler ve form kayıtları yalnızca kullanılan tarayıcıda saklanır; başka cihazlara aktarılmaz.
- Formlar e-posta için alıcı, konu ve mesajı hazırlar ancak gerçek e-posta göndermez. Demo giriş gerçek kimlik doğrulama sağlamaz.
- Duyuru ekleri tarayıcı depolama kotasına, Bootstrap JavaScript paketi ve Google Haritalar internet bağlantısına bağlıdır.
- Temiz başlangıç verileriyle deneme yapmak için tüm gizli pencereler kapatılarak yeni bir gizli tarayıcı oturumu açılabilir.

## Kontroller

Kaynak kod incelemesinde 17 HTML ve 38 JavaScript dosyası belirlenmiş, 291 yerel HTML dosya başvurusunda eksik hedef bulunmamıştır.

Canlı kullanım kontrollerinde dosya indirme, uyuşmayan istatistik toplamlarının reddedilmesi, klavye ile navigasyon, modal kapatma ve görünür klavye odağı test edilmiştir.

Responsive tasarım için Bootstrap grid sistemi, viewport ayarları ve CSS medya sorguları kullanılmıştır. CSS üzerinden incelenen altı temel renk çiftinin kontrast oranları, normal metinler için hedeflenen 4,5:1 değerini karşılamaktadır.

Proje GitHub Pages üzerinden başarıyla yayımlanmıştır.

## Lisans

[Bootstrap Admin / HTML](https://github.com/danilo62x/bootstrap-admin-html) şablonunun MIT lisansı ve telif bildirimi [LICENSE](LICENSE) dosyasında korunmuştur.
