export const serviceSeed = [
  {
    id: 1,
    slug: 'web-tasarim-gelistirme',
    title: 'Web Tasarım ve Geliştirme',
    shortDescription: 'Modern, hızlı ve responsive kurumsal web çözümleri.',
    description: 'Marka kimliğine uygun, kullanıcı deneyimini ve performansı merkeze alan web projeleri geliştiriyoruz.',
    price: 15000,
    image: 'assets/images/services/web-development.svg',
    features: ['Responsive tasarım', 'SEO uyumlu yapı', 'Performans optimizasyonu'],
    active: true
  },
  {
    id: 2,
    slug: 'mobil-uygulama',
    title: 'Mobil Uygulama Geliştirme',
    shortDescription: 'İş süreçlerine uygun mobil uygulama çözümleri.',
    description: 'Kullanıcı odaklı arayüz ve sürdürülebilir yazılım mimarisi ile mobil çözümler tasarlıyoruz.',
    price: 30000,
    image: 'assets/images/services/mobile-app.svg',
    features: ['UI/UX tasarımı', 'API entegrasyonu', 'Test ve yayın desteği'],
    active: true
  },
  {
    id: 3,
    slug: 'kurumsal-yazilim',
    title: 'Kurumsal Yazılım Çözümleri',
    shortDescription: 'İş süreçlerini dijitalleştiren özel yazılım çözümleri.',
    description: 'Kurumun ihtiyacına göre ölçeklenebilir yönetim ve otomasyon yazılımları geliştiriyoruz.',
    price: 45000,
    image: 'assets/images/services/enterprise-software.svg',
    features: ['İhtiyaç analizi', 'Modüler mimari', 'Raporlama ve dashboard'],
    active: true
  }
];

export const announcementSeed = [
  { id: 1, title: 'Yeni Kurumsal Web Paketimiz Yayında', summary: 'Kurumsal web çözümlerimiz güncellendi.', content: 'Yeni paket kapsamında responsive tasarım, performans ve temel SEO çalışmaları birlikte sunulmaktadır.', publishedAt: '2026-10-20T10:00:00', active: true },
  { id: 2, title: 'Mobil Uygulama Danışmanlığı', summary: 'Yeni danışmanlık hizmetimiz başladı.', content: 'Mobil ürün fikrinden yayın sürecine kadar teknik danışmanlık hizmeti sunuyoruz.', publishedAt: '2026-10-15T10:00:00', active: true },
  { id: 3, title: 'UI/UX Tasarım Sürecimiz Yenilendi', summary: 'Yeni prototipleme yaklaşımımızı devreye aldık.', content: 'Kullanıcı testleri ve prototipleme adımlarını proje sürecimize daha erken dahil ediyoruz.', publishedAt: '2026-10-10T10:00:00', active: true },
  { id: 4, title: 'Bakım ve Destek Paketleri', summary: 'Aylık bakım paketlerimiz güncellendi.', content: 'Web ve yazılım projeleri için düzenli bakım, güvenlik kontrolü ve içerik desteği sağlanmaktadır.', publishedAt: '2026-10-05T10:00:00', active: true },
  { id: 5, title: 'Yeni Proje Başvuruları Açıldı', summary: 'Yeni dönem proje taleplerini kabul ediyoruz.', content: 'Web, mobil ve kurumsal yazılım projeleri için ön görüşme formu üzerinden başvuru yapılabilir.', publishedAt: '2026-10-01T10:00:00', active: true }
];

const processCards = [
  {
    title: 'Birlikte keşfederiz',
    description: 'İhtiyaçları ve öncelikleri birlikte belirler, kapsamı netleştiririz. Kullanıcı beklentileri ile iş hedeflerini ortak bir proje planında buluştururuz.'
  },
  {
    title: 'Görerek geliştiririz',
    description: 'Fikirleri önce test edilebilir tasarımlara, ardından çalışan ürünlere dönüştürürüz. Düzenli geri bildirimle kararları erken aşamada doğrularız.'
  },
  {
    title: 'Sürekliliği gözetiriz',
    description: 'Test, dokümantasyon ve bakım ihtiyaçlarını geliştirme sürecinin parçası sayarız. Ürünün yayından sonra da yönetilebilir olmasını hedefleriz.'
  }
];

export const pageContentSeed = {
  'home-title': 'Fikirleri güçlü dijital ürünlere dönüştürüyoruz.',
  'home-summary': 'Web tasarımı, mobil uygulamalar ve kurumsal yazılım çözümleriyle markaların dijital dönüşümünü destekliyoruz.',
  'home-process-title': 'Açık iletişim, görünür ilerleme.',
  'about-title': 'Teknolojiyi işiniz için anlamlı hale getiriyoruz.',
  'about-summary': 'Strateji, tasarım ve yazılımı aynı masada buluşturuyor; fikirden kullanıma uzanan süreçte markaların yanında yer alıyoruz.',
  'about-story-title': 'İyi bir çözüm, doğru soruyla başlar.',
  'about-content': [
    'NovaSoft Ajans, işletmelerin günlük işlerini kolaylaştıran ve kullanıcılarına değer katan dijital ürünler geliştirmek için yola çıktı.',
    'Her projeye işinizi, kullanıcılarınızı ve başarı ölçütlerinizi anlayarak başlıyoruz. Tasarımı ve teknik altyapıyı bu hedeflere göre şekillendiriyoruz.'
  ].join('\n\n'),
  'about-process-title': 'Açık iletişim, görünür ilerleme.',
  'about-values-title': 'Değerlerimiz',
  'about-values-intro': 'Güvenin, verilen sözlerle yapılan işin birbirini tutmasıyla kurulduğuna inanıyoruz.',
  'about-values': [
    'Şeffaflık | Kapsamı, takvimi ve teknik tercihleri anlaşılır biçimde paylaşırız.',
    'Sorumluluk | Üstlendiğimiz işin kalitesini ve kullanıcıya etkisini sahipleniriz.',
    'İş birliği | Müşterilerimizi ve farklı disiplinleri karar sürecine dahil ederiz.',
    'Öğrenme | Geri bildirimleri iyileştirmeye dönüştürür, bilgimizi ekip içinde paylaşırız.'
  ].join('\n'),
  'about-expertise-title': 'Deneyim ve uzmanlık alanlarımız',
  'about-expertise-intro': 'Farklı dijital temas noktalarını, tutarlı bir kullanıcı deneyimi ve sürdürülebilir bir teknik yapı etrafında birleştiriyoruz.',
  'about-expertise': [
    'Mobil uyumlu web arayüzleri ve performans odaklı geliştirme',
    'Mobil ürün tasarımı ve uygulama geliştirme',
    'Kurumsal süreç analizi, otomasyon ve API entegrasyonları',
    'Kullanıcı araştırması, arayüz tasarımı ve test',
    'Teknik SEO ve dijital büyüme çalışmalarına destek'
  ].join('\n'),
  mission: [
    'İşletmelerin ihtiyaçlarını anlaşılır, erişilebilir ve sürdürülebilir dijital çözümlere dönüştürmek.',
    'Tasarım ve mühendislik yetkinliklerimizi bir araya getirerek kullanıcıların kolayca benimsediği ürünler geliştiriyoruz. Müşterilerimizin süreçlerini sadeleştirmeyi, kaynaklarını daha verimli kullanmasını ve dijital kanallarda güvenle büyümesini destekliyoruz.'
  ].join('\n\n'),
  vision: [
    'Teknoloji kararlarında güvenilen, ürettiği işin kalitesiyle uzun vadeli ortaklıklar kuran bir dijital çözüm ekibi olmak.',
    'Değişen teknolojileri yalnızca yeni oldukları için değil, çözdükleri problem ve sağladıkları fayda üzerinden değerlendiriyoruz. Bilgimizi sürekli geliştirerek farklı ölçeklerdeki işletmeler için dijital dönüşümü daha ulaşılabilir hale getirmeyi hedefliyoruz.'
  ].join('\n\n'),
  values: [
    'Kullanıcıya saygı | Ürünleri kullanıcı ihtiyaçlarına göre tasarlarız. Erişilebilirliği ve kolay kullanımı geliştirme sürecinin başından itibaren gözetiriz.',
    'Dürüst iletişim | Yapabileceklerimizi, sınırları ve riskleri açıkça paylaşırız. Kararların herkes tarafından anlaşılmasını önemseriz.',
    'Kalite ve özen | Çalışan bir özellik kadar, onun güvenilir ve bakımı kolay olmasına da önem veririz. Test ve gözden geçirme için zaman ayırırız.',
    'Birlikte üretmek | Farklı uzmanlıkları ortak bir hedefte buluştururuz. Müşteri geri bildirimlerini ürün geliştirme sürecinin doğal bir parçası sayarız.',
    'Sürekli gelişim | Deneyimlerimizden öğrenir, bilgi paylaşır ve çalışma yöntemlerimizi iyileştiririz. Teknoloji seçimlerini somut ihtiyaçlarla ilişkilendiririz.',
    'Uzun vadeli düşünmek | Bugünkü ihtiyacı çözerken yarının bakım ve büyüme gereksinimlerini de değerlendiririz. Gereksiz karmaşıklıktan kaçınırız.'
  ].join('\n'),
  'footer-description': 'Web siteleri, mobil uygulamalar ve kurumsal yazılım çözümleri tasarlıyor ve geliştiriyoruz.',
  address: 'Kocaeli Üniversitesi, Umuttepe Yerleşkesi, 41001 İzmit/Kocaeli, Türkiye.',
  phone: '+90 216 555 01 24',
  email: 'info@novasoftajans.com',
  designer: 'Bersu Demir',
  linkedin: 'https://www.linkedin.com/in/bersudemir/',
  github: 'https://github.com/bersudemir/dijital-ajans-web-projesi',
  ...Object.fromEntries(['home', 'about'].flatMap(page => processCards.flatMap(({ title, description }, index) => [
    [`${page}-process-${index + 1}-title`, title],
    [`${page}-process-${index + 1}-description`, description]
  ])))
};

export const departmentSeed = [
  {
    id: 'yazilim',
    title: 'Yazılım Geliştirme',
    description: 'İş ihtiyaçlarını güvenilir ve geliştirilebilir dijital ürünlere dönüştürür. Tasarım ekibiyle birlikte çalışarak arayüzden veri akışına kadar ürünün teknik bütünlüğünü sağlar.',
    skills: 'JavaScript, HTML/CSS, API tasarımı, veri modelleme, sürüm kontrolü ve yazılım testleri.',
    tasks: [
      'Gereksinim analizi ve teknik çözüm planlama',
      'Web ve mobil uygulama geliştirme',
      'Kurumsal sistem ve API entegrasyonları',
      'Test, performans iyileştirme ve bakım'
    ].join('\n')
  },
  {
    id: 'tasarim',
    title: 'UI/UX Tasarım',
    description: 'Kullanıcıların beklentilerini ve davranışlarını anlamaya odaklanır. Araştırma bulgularını anlaşılır akışlara, tutarlı arayüzlere ve test edilebilir tasarımlara dönüştürür.',
    skills: 'Figma, tasarım sistemleri, responsive arayüzler, erişilebilirlik ve kullanılabilirlik testleri.',
    tasks: [
      'Kullanıcı araştırması ve ihtiyaçların belirlenmesi',
      'Bilgi mimarisi ve kullanıcı akışlarının tasarlanması',
      'Arayüz ve etkileşim tasarımı',
      'Kullanılabilirlik değerlendirmesi ve tasarım devri'
    ].join('\n')
  },
  {
    id: 'pazarlama',
    title: 'Dijital Pazarlama',
    description: 'Markaların dijital kanallarda doğru kitleye ulaşmasını destekler. İçerik, arama görünürlüğü ve kampanya çalışmalarını iş hedefleriyle ilişkilendirerek düzenli olarak değerlendirir.',
    skills: 'İçerik stratejisi, teknik SEO, arama ve sosyal medya reklamcılığı, web analitiği ve dönüşüm optimizasyonu.',
    tasks: [
      'Dijital iletişim ve içerik planlama',
      'SEO ihtiyaçlarının belirlenmesi ve takibi',
      'Sosyal medya ve kampanya koordinasyonu',
      'Kanal performansının analizi ve iyileştirme önerileri'
    ].join('\n')
  }
];
