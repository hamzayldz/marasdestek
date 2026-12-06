export type Service = {
  slug: string;
  image?: string;
  name: string;
  shortName: string;
  eyebrow: string;
  summary: string;
  description: string;
  details: { title: string; description: string; points: string[] }[];
  pricingFactors: string[];
  benefits: string[];
  steps: string[];
  faqs: { question: string; answer: string }[];
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "temizlik-hizmetleri",
    name: "Ev ve iş yeri temizlik hizmetleri",
    shortName: "Temizlik",
    eyebrow: "Yaşam alanları",
    summary: "Eviniz ve iş yeriniz için temizlik taleplerinizi doğru hizmet sağlayıcılarla buluşturuyoruz.",
    description:
      "Ev temizliği, taşınma öncesi veya sonrası temizlik ve iş yeri temizliği gibi ihtiyaçlarınızı tek bir noktadan iletin. İhtiyacınızın kapsamını paylaşın; size uygun hizmet seçeneklerini ve çalışma koşullarını sağlayıcılarla birlikte netleştirin.",
    details: [
      {
        title: "İhtiyaca göre şekillenen temizlik",
        description:
          "Her alanın ve kullanım biçiminin ihtiyacı farklıdır. Görüşme sırasında beklentilerinizi ve öncelikli alanları belirtmeniz, hizmet kapsamının daha net planlanmasına yardımcı olur.",
        points: [
          "Rutin ev temizliği ve belirli odalara odaklanan işler",
          "Taşınma öncesi veya sonrası boş alan temizliği",
          "Ofis ve ortak kullanım alanları için temizlik planı",
        ],
      },
      {
        title: "Hizmet öncesi neleri netleştirmeli?",
        description:
          "İşe başlamadan önce dahil olan işleri, tahmini süreyi ve kullanılacak ekipman koşullarını hizmet sağlayıcıyla birlikte gözden geçirin.",
        points: [
          "Alan büyüklüğü, oda sayısı ve özel yüzeyler",
          "Cam, mutfak, banyo gibi öncelikli bölümler",
          "Malzeme temini, erişim ve uygun gün/saat",
        ],
      },
    ],
    pricingFactors: [
      "Temizlenecek alanın büyüklüğü ve oda sayısı",
      "İstenen işlerin kapsamı ve alanın mevcut durumu",
      "Malzeme, ekipman ve hizmet zamanı",
    ],
    benefits: [
      "İhtiyacınıza göre hizmet kapsamı belirleme",
      "Farklı temizlik talepleri için tek iletişim noktası",
      "Hizmet öncesi kapsam ve beklentileri netleştirme",
    ],
    steps: [
      "Temizlik ihtiyacınızı ve tercih ettiğiniz zamanı belirtin.",
      "Talebinize uygun hizmet seçeneğini birlikte değerlendirelim.",
      "Kapsam ve koşulları hizmet sağlayıcıyla netleştirerek planınızı oluşturun.",
    ],
    faqs: [
      {
        question: "Hangi temizlik hizmetleri için talep oluşturabilirim?",
        answer:
          "Ev temizliği, taşınma temizliği ve iş yeri temizliği gibi farklı ihtiyaçlarınızı iletebilirsiniz. Hizmetin kapsamı ve uygunluğu talebinize göre belirlenir.",
      },
      {
        question: "Temizlik hizmetinin fiyatı nasıl belirlenir?",
        answer:
          "Fiyat; alanın büyüklüğü, istenen işler ve hizmet zamanı gibi detaylara göre hizmet sağlayıcı tarafından değerlendirilir. Kesin kapsamı ve ücreti hizmet öncesinde netleştirin.",
      },
      {
        question: "Temizlik malzemeleri hizmete dahil mi?",
        answer:
          "Malzeme ve ekipman koşulları sağlayıcıya ve hizmet kapsamına göre değişebilir. Talebinizi oluştururken bu konuyu belirtip hizmet öncesinde teyit edin.",
      },
    ],
    keywords: ["ev temizliği", "iş yeri temizliği", "taşınma temizliği", "temizlik hizmeti"],
  },
  {
    slug: "hali-yikama",
    name: "Halı yıkama hizmetleri",
    shortName: "Halı yıkama",
    eyebrow: "Ev temizliği",
    summary: "Halılarınızın türüne ve ihtiyacınıza uygun yıkama seçeneklerini Kahramanmaraş'taki hizmet sağlayıcılarla değerlendirin.",
    description:
      "Halı yıkama talebinizi iletin; halınızın türü, ölçüsü ve temizlik ihtiyacına göre uygun hizmet seçeneklerini değerlendirin. Yıkama yöntemi, teslim alma ve teslim koşulları hizmet sağlayıcı tarafından belirlenir; işlem öncesinde kapsamı ve ücreti netleştirin.",
    details: [
      {
        title: "Halı türüne uygun temizlik",
        description:
          "Halıların iplik yapısı, tabanı, rengi ve bakım talimatları farklı olabilir. Halının etiketini ve bilinen özelliklerini paylaşın; uygulanacak yöntemi sağlayıcıyla işlem öncesinde teyit edin.",
        points: [
          "Halı sayısı, yaklaşık ölçüsü ve türünün belirtilmesi",
          "Leke, koku veya hassasiyet gibi özel durumların paylaşılması",
          "Uygun yıkama ve kurutma yönteminin sağlayıcıyla netleştirilmesi",
        ],
      },
      {
        title: "Teslim alma ve iade planı",
        description:
          "Halıların nereden alınacağı, ne zaman teslim edileceği ve hizmetin hangi koşullarda tamamlanacağı önceden konuşulmalıdır. Teslimat adresini ve varsa ek ücretleri randevudan önce teyit edin.",
        points: [
          "Alım ve teslimat bölgeleri ile tarih aralığının belirlenmesi",
          "Teslim öncesi halıların durumunun kayıt altına alınması",
          "Hizmet sonrası kontrol ve olası ek işlemlerin açıklığa kavuşturulması",
        ],
      },
    ],
    pricingFactors: [
      "Halıların ölçüsü, sayısı ve materyal özellikleri",
      "Leke durumu ve talep edilen ek işlemler",
      "Teslim alma, iade ve adres koşulları",
    ],
    benefits: [
      "Halı türü ve temizlik ihtiyacına göre seçenekleri değerlendirme",
      "Alım, teslimat ve işlem kapsamını önceden netleştirme",
      "Fiyat ve olası ek ücretleri hizmet başlamadan öğrenme",
    ],
    steps: [
      "Halı sayısını, yaklaşık ölçülerini ve varsa özel durumları paylaşın.",
      "Yıkama yöntemi, teslim alma ve iade koşullarını sağlayıcıyla değerlendirin.",
      "Ücret ve süreyi teyit ederek halı teslimatını planlayın.",
    ],
    faqs: [
      {
        question: "Halı yıkama ücreti nasıl belirlenir?",
        answer:
          "Ücret; halının ölçüsü, türü, sayısı ve talep edilen ek işlemlere göre değişebilir. Alım ve teslimat ücretlerini de hizmet sağlayıcıdan önceden öğrenin.",
      },
      {
        question: "Halılar adresimden alınıp teslim ediliyor mu?",
        answer:
          "Alım ve teslimat olanağı hizmet sağlayıcının çalışma bölgesine ve koşullarına bağlıdır. Adresinizi ve uygun zaman aralığını talebiniz sırasında paylaşarak teyit edin.",
      },
      {
        question: "Halıdaki her leke çıkar mı?",
        answer:
          "Lekenin türü, halının materyali ve önceki müdahaleler sonucu etkileyebilir; kesin sonuç garanti edilemez. Halıya evde kimyasal uygulamadan önce bakım talimatlarını kontrol edin ve lekeyi sağlayıcıya bildirin.",
      },
    ],
    keywords: ["Kahramanmaraş halı yıkama", "Maraş halı yıkama", "halı yıkama fiyatları", "halı yıkama hizmeti"],
  },
  {
    slug: "koltuk-temizleme",
    name: "Koltuk ve döşeme temizliği",
    shortName: "Koltuk temizleme",
    eyebrow: "Ev temizliği",
    summary: "Koltuk ve döşemeleriniz için kumaş türüne ve temizlik ihtiyacına uygun hizmet seçeneklerini değerlendirin.",
    description:
      "Koltuk, sandalye ve diğer döşemeli mobilyalarınız için temizlik talebinizi iletin. Kumaş türü, ürünün kullanım talimatları ve mevcut lekeler uygulanabilecek yöntemi etkiler. İşlem, kuruma süresi ve ücret koşullarını hizmet sağlayıcıyla önceden netleştirin.",
    details: [
      {
        title: "Kumaşa uygun uygulama",
        description:
          "Döşemelik kumaşların bakım talimatları ve temizlik toleransı değişebilir. Varsa üretici etiketini ve daha önce yapılan işlemleri sağlayıcıyla paylaşın; yöntemin kumaşa uygunluğunu başlamadan önce sorun.",
        points: [
          "Koltuk modeli, oturma grubu ve temizlenecek parça sayısı",
          "Kumaş türü, etiket bilgisi ve bilinen hassasiyetler",
          "Leke ve koku gibi özel durumların işlem öncesinde bildirilmesi",
        ],
      },
      {
        title: "İşlem ve kuruma koşullarını planlama",
        description:
          "Uygulama sırasında mobilyanın hazırlanması, kullanılacak ürünler ve işlem sonrası havalandırma gerekebilir. Tahmini işlem ve kuruma süresini, ev koşullarınıza göre hizmet sağlayıcıyla planlayın.",
        points: [
          "Uygulama öncesi alanın ve mobilyanın hazırlanması",
          "Kullanılacak temizlik yöntemi ve ürünler hakkında bilgi alınması",
          "İşlem sonrası kullanım için önerilen bekleme süresinin öğrenilmesi",
        ],
      },
    ],
    pricingFactors: [
      "Koltuk ve döşemeli mobilya parça sayısı",
      "Kumaş türü, mevcut durum ve leke yoğunluğu",
      "Talep edilen uygulama, ulaşım ve kuruma koşulları",
    ],
    benefits: [
      "Koltuk ve döşeme temizliği için talebinizi tek noktadan iletme",
      "Kumaş ve işlem koşullarını hizmet öncesi görüşme",
      "Ücret, işlem süresi ve kuruma önerilerini önceden öğrenme",
    ],
    steps: [
      "Temizlenecek koltukları, kumaş bilgilerini ve özel durumları paylaşın.",
      "Uygulanacak yöntemi, hazırlık ve kuruma koşullarını sağlayıcıyla netleştirin.",
      "Ücret ve randevuyu teyit ederek hizmeti planlayın.",
    ],
    faqs: [
      {
        question: "Koltuk yıkama fiyatı neye göre değişir?",
        answer:
          "Fiyat; koltuk sayısı ve modeli, kumaş türü, mevcut leke durumu ve talep edilen işlemlere göre belirlenebilir. Net teklifi işlem kapsamıyla birlikte hizmet sağlayıcıdan alın.",
      },
      {
        question: "Koltuklar işlemden sonra ne kadar sürede kurur?",
        answer:
          "Kuruma süresi kumaş, uygulama yöntemi, ortam sıcaklığı ve havalandırma gibi koşullara bağlıdır. Tahmini süreyi ve mobilyayı ne zaman kullanabileceğinizi sağlayıcıya sorun.",
      },
      {
        question: "Her kumaş türüne aynı temizlik yöntemi uygulanır mı?",
        answer:
          "Hayır. Kumaşın bakım talimatları ve hassasiyeti dikkate alınmalıdır. Etiket bilgisini sağlayıcıyla paylaşın ve uygulanacak yöntemin kumaşa uygunluğunu işlem öncesinde teyit edin.",
      },
    ],
    keywords: ["Kahramanmaraş koltuk temizleme", "Maraş koltuk yıkama", "koltuk yıkama hizmeti", "döşeme temizliği"],
  },
  {
    slug: "petek-temizleme",
    image: "/images/petek-radyator.jpg",
    name: "Petek temizleme ve kalorifer bakımı",
    shortName: "Petek temizleme",
    eyebrow: "Isıtma sistemleri",
    summary: "Petek ve kalorifer sistemi temizliği talepleriniz için uygun uzmanlara ulaşın.",
    description:
      "Petek temizliği veya kalorifer tesisatı bakımı mı planlıyorsunuz? Sisteminizle ilgili gözlemlerinizi ve talebinizi paylaşın. Uygulanacak yöntem, kapsam ve ücret hizmet sağlayıcının değerlendirmesiyle belirlenir.",
    details: [
      {
        title: "Isıtma sisteminiz için doğru kapsam",
        description:
          "Peteklerin bazı bölümlerinin farklı ısınması veya sistemin bakım ihtiyacı gibi gözlemlerinizi paylaşın. İşlem gerekip gerekmediğini ve uygun yöntemi uzman değerlendirmelidir.",
        points: [
          "Petek ve tesisatın genel durumunun değerlendirilmesi",
          "Uygulanacak temizleme yönteminin ve kapsamın açıklanması",
          "İşlem sonrası kontrol ve kullanım önerilerinin konuşulması",
        ],
      },
      {
        title: "Randevu öncesi paylaşabilecekleriniz",
        description:
          "Sistem bilgileri ön değerlendirmeyi kolaylaştırır. Tesisatla ilgili teknik müdahaleleri kendiniz yapmaya çalışmayın; uygulama ve kontrolleri uzmanla planlayın.",
        points: [
          "Petek sayısı ve konutun yaklaşık büyüklüğü",
          "Kombi/ısıtma sistemi türü ve bilinen bakım geçmişi",
          "Sorunun hangi alanlarda ve ne zamandır görüldüğü",
        ],
      },
    ],
    pricingFactors: [
      "Petek sayısı ve tesisatın büyüklüğü",
      "Sistemin mevcut durumu ve erişim koşulları",
      "İşlem yöntemi ve ek kontrol ihtiyacı",
    ],
    benefits: [
      "Petek temizliği ve sistem bakımı taleplerini iletme",
      "İşlem kapsamını önceden konuşma",
      "Hizmete uygun sağlayıcı seçeneklerini değerlendirme",
    ],
    steps: [
      "Kaç petek olduğunu ve yaşadığınız sorunu paylaşın.",
      "Uygun hizmet kapsamı ve yöntemini sağlayıcıyla değerlendirin.",
      "Randevu, ücret ve işlem detaylarını netleştirin.",
    ],
    faqs: [
      {
        question: "Petek temizliği ne zaman yaptırılmalı?",
        answer:
          "İhtiyaç; sistemin kullanımına, bakım geçmişine ve gözlemlenen duruma göre değişir. Uygun zaman ve işlem gerekliliğini bir ısıtma sistemi uzmanıyla değerlendirin.",
      },
      {
        question: "Petek temizleme fiyatı neye göre değişir?",
        answer:
          "Petek sayısı, tesisatın durumu, erişim koşulları ve talep edilen işlemler fiyatı etkileyebilir. Net ücret için kapsamı hizmet sağlayıcıyla teyit edin.",
      },
      {
        question: "İşlem ne kadar sürer?",
        answer:
          "Süre, sistemin büyüklüğüne ve durumuna bağlıdır. Randevu öncesinde tahmini süreyi hizmet sağlayıcınızdan öğrenebilirsiniz.",
      },
    ],
    keywords: ["petek temizleme", "kalorifer peteği temizliği", "kalorifer bakımı", "ısıtma sistemi"],
  },
  {
    slug: "dogalgaz-tesisati",
    name: "Doğalgaz tesisatı hizmetleri",
    shortName: "Doğalgaz tesisatı",
    eyebrow: "Tesisat ve bakım",
    summary: "Doğalgaz tesisatıyla ilgili bakım ve uygulama taleplerinizi uzmanlara iletin.",
    description:
      "Doğalgaz tesisatı, bağlantı ve bakım ihtiyaçlarınızda talebinizi doğru hizmet sağlayıcıya ulaştırmanıza yardımcı oluyoruz. İşin kapsamı, uygunluk ve uygulama koşulları yetkili uzman tarafından değerlendirilir.",
    details: [
      {
        title: "Tesisat işinin kapsamını belirleme",
        description:
          "Yeni tesisat, mevcut hatta değişiklik veya bakım talebinin her biri farklı değerlendirme gerektirir. Uygulanabilir yöntem; mevzuat, proje ve dağıtım şirketi koşullarına göre yetkili uzman tarafından belirlenmelidir.",
        points: [
          "Yeni tesisat ve cihaz bağlantısı talepleri",
          "Mevcut tesisatta yenileme veya değişiklik ihtiyacı",
          "Kontrol, bakım ve arıza değerlendirme talepleri",
        ],
      },
      {
        title: "Yetkinlik ve güvenlik önceliklidir",
        description:
          "Doğalgaz tesisatında işlemleri kendiniz yapmayın veya ehil olmayan kişilere yaptırmayın. Hizmet almadan önce sağlayıcının gerekli yetkinlik ve izinlerini, iş kapsamını ve teslim koşullarını teyit edin.",
        points: [
          "Gerekli proje, izin ve uygunluk süreçlerini sorun",
          "İşlem öncesi yazılı kapsam ve ücret bilgisi alın",
          "Gaz kokusu gibi acil durumlarda hizmet randevusu beklemeyin",
        ],
      },
    ],
    pricingFactors: [
      "Yapılacak işin türü ve tesisatın mevcut durumu",
      "Gerekli malzeme, proje ve izin süreçleri",
      "Keşif, erişim ve ek işçilik gereksinimi",
    ],
    benefits: [
      "Tesisat ihtiyacınızı tek noktadan iletme",
      "İşlem kapsamını ve keşif ihtiyacını değerlendirme",
      "Yetkinlik ve gerekli belgeleri hizmet öncesinde teyit etme",
    ],
    steps: [
      "İhtiyacınızı ve varsa mevcut tesisat bilgilerini paylaşın.",
      "Keşif ve gerekli işlemleri sağlayıcıyla değerlendirin.",
      "Yetkinlik, kapsam, ücret ve randevuyu teyit ederek ilerleyin.",
    ],
    faqs: [
      {
        question: "Doğalgaz tesisatı işlemlerini kim yapar?",
        answer:
          "Tesisatla ilgili işlemler, işin türüne göre gerekli yetkinlik ve izinlere sahip uzmanlar tarafından yapılmalıdır. Hizmet almadan önce sağlayıcının yetkinliğini ve gerekli belgelerini teyit edin.",
      },
      {
        question: "Doğalgaz tesisatı için keşif gerekir mi?",
        answer:
          "İşin kapsamına göre yerinde inceleme gerekebilir. Keşif ihtiyacını talebinizi değerlendirirken hizmet sağlayıcıyla netleştirin.",
      },
      {
        question: "Doğalgaz kokusu alırsam ne yapmalıyım?",
        answer:
          "Doğalgaz kokusu şüphesinde ortamı havalandırın, elektrik düğmelerini kullanmayın, güvenli şekilde dışarı çıkın ve bulunduğunuz yerdeki doğalgaz acil hattını arayın. Bu web sitesi acil müdahale hattı değildir.",
      },
    ],
    keywords: ["doğalgaz tesisatı", "doğalgaz tesisatçısı", "doğalgaz bakım", "tesisat hizmeti"],
  },
  {
    slug: "evde-hemsirelik",
    image: "/images/evde-bakim-ekipmani.jpg",
    name: "Evde hemşirelik ve bakım desteği",
    shortName: "Evde hemşirelik",
    eyebrow: "Sağlık ve bakım",
    summary: "Evde bakım ve hemşirelik taleplerinizi uygun sağlık profesyonelleriyle görüşün.",
    description:
      "Evde bakım veya hemşirelik desteği arıyorsanız ihtiyaçlarınızı paylaşarak uygun hizmet seçeneklerini değerlendirebilirsiniz. Sağlık hizmetinin kapsamı ve uygunluğu, nitelikli sağlık profesyoneli tarafından belirlenmelidir.",
    details: [
      {
        title: "Kişiye ve ihtiyaca göre bakım planı",
        description:
          "Evde sunulabilecek bakımın türü, sıklığı ve uygunluğu kişinin durumuna göre değişir. İhtiyaçları sağlık profesyoneliyle görüşerek hizmet kapsamını ve gerekli hazırlıkları netleştirin.",
        points: [
          "Günlük yaşam ve bakım desteği ihtiyacının görüşülmesi",
          "Ziyaret sıklığı, süre ve ev koşullarının planlanması",
          "Hizmet kapsamı dışında kalan ihtiyaçların belirlenmesi",
        ],
      },
      {
        title: "Sağlık hizmetinde güven ve mahremiyet",
        description:
          "Sağlık hizmetlerini yalnızca uygun mesleki yeterliliğe sahip kişilerden alın. Sağlık bilgilerini paylaşmadan önce neden gerektiğini sorun ve kişisel verilerin nasıl korunacağını hizmet sağlayıcıyla konuşun.",
        points: [
          "Mesleki yetkinlik ve gerekli belgeleri doğrulayın",
          "Bakım planını ve ücret koşullarını önceden netleştirin",
          "Acil durumlarda 112 Acil Çağrı Merkezi'ni arayın",
        ],
      },
    ],
    pricingFactors: [
      "Ziyaret süresi ve hizmetin sıklığı",
      "Bakım ihtiyacının kapsamı ve özel gereksinimler",
      "Ulaşım, zamanlama ve gerekli ekipman koşulları",
    ],
    benefits: [
      "Bakım ihtiyacınızı ve tercihlerinizi iletme",
      "Hizmet kapsamı ve randevu koşullarını görüşme",
      "Sağlık profesyonelinin yetkinlik ve belgelerini teyit etme",
    ],
    steps: [
      "İhtiyaç duyduğunuz bakım türünü ve tercih ettiğiniz zamanı belirtin.",
      "Uygunluk, kapsam ve gerekli hazırlıkları sağlık profesyoneliyle görüşün.",
      "Yetkinlik ve koşulları teyit ettikten sonra randevuyu planlayın.",
    ],
    faqs: [
      {
        question: "Evde hemşirelik hizmeti hangi durumlarda alınabilir?",
        answer:
          "Hizmetin uygunluğu, kişinin sağlık durumu ve ihtiyaçlarına göre sağlık profesyoneli tarafından değerlendirilir. Buradaki bilgiler tıbbi tavsiye yerine geçmez.",
      },
      {
        question: "Hizmet öncesinde hangi bilgileri paylaşmalıyım?",
        answer:
          "Bakım ihtiyacını, tercih edilen zamanı ve varsa özel gereksinimleri paylaşabilirsiniz. Hassas sağlık bilgilerini yalnızca gerekli olduğunda, doğrudan yetkili sağlık profesyoneliyle görüşün.",
      },
      {
        question: "Acil sağlık durumlarında bu hizmetten yararlanabilir miyim?",
        answer:
          "Hayır. Acil durumlarda 112 Acil Çağrı Merkezi'ni arayın. Bu site acil sağlık hizmeti sunmaz.",
      },
    ],
    keywords: ["evde hemşirelik", "evde bakım", "hemşire hizmeti", "bakım desteği"],
  },
  {
    slug: "e-ticaret-danismanligi",
    name: "E-ticaret danışmanlığı",
    shortName: "E-ticaret danışmanlığı",
    eyebrow: "Dijital ticaret",
    summary: "E-ticaret işinizi büyütmek için danışmanlık ihtiyaçlarınızı uzmanlarla değerlendirin.",
    description:
      "Yeni bir online mağaza kurma, mevcut satış kanallarınızı iyileştirme veya dijital operasyonlarınızı düzenleme konularında danışmanlık talebinizi iletin. Hedeflerinize ve mevcut altyapınıza göre çalışma kapsamını birlikte belirleyin.",
    details: [
      {
        title: "Mağazanızın satış yolculuğunu değerlendirme",
        description:
          "Ürün sayfalarından sipariş sonrası sürece kadar müşteri deneyiminin farklı adımlarını birlikte inceleyin. Öncelik, tek bir metriğe değil iş hedeflerinizin tamamına göre belirlenmelidir.",
        points: [
          "Ürün kataloğu, kategori yapısı ve içerik kalitesi",
          "Pazaryeri ve kendi e-ticaret sitenizin işleyişi",
          "Sipariş, stok, kargo ve müşteri iletişim süreçleri",
        ],
      },
      {
        title: "Ölçülebilir ve gerçekçi bir çalışma planı",
        description:
          "Danışmanlık başlamadan önce teslim edilecek çıktıları, sorumlulukları ve başarı ölçüm yöntemini netleştirin. Satış veya büyüme sonuçları garanti edilemez; performans işletmenizin birçok unsuruna bağlıdır.",
        points: [
          "Mevcut durum ve hedeflerin başlangıçta kayda alınması",
          "Önceliklendirilmiş öneriler ve uygulanabilir takvim",
          "Raporlama sıklığı ve danışmanlık sınırlarının belirlenmesi",
        ],
      },
    ],
    pricingFactors: [
      "İncelenecek mağaza, kanal ve ürün sayısı",
      "Analiz, uygulama ve takip desteğinin kapsamı",
      "Raporlama ve çalışma süresi",
    ],
    benefits: [
      "İş hedeflerinizi ve mevcut durumu birlikte netleştirme",
      "Pazaryeri, mağaza ve operasyon ihtiyaçlarını değerlendirme",
      "İhtiyaca göre danışmanlık kapsamı oluşturma",
    ],
    steps: [
      "İşletmenizin hedefini ve mevcut satış kanallarını paylaşın.",
      "Öncelikleri ve ihtiyaç duyulan uzmanlık alanlarını belirleyin.",
      "Danışmanlık kapsamı, takvim ve çalışma koşullarını netleştirin.",
    ],
    faqs: [
      {
        question: "E-ticaret danışmanlığı kimler için uygundur?",
        answer:
          "Online satışa yeni başlayacak işletmeler ve mevcut e-ticaret süreçlerini geliştirmek isteyen ekipler ihtiyaçlarını değerlendirebilir.",
      },
      {
        question: "Danışmanlık hangi konuları kapsar?",
        answer:
          "Kapsam; iş hedeflerine göre mağaza kurulumu, satış kanalları, içerik ve operasyon süreçleri gibi başlıkları içerebilir. Yapılacak işler çalışma öncesinde netleştirilir.",
      },
      {
        question: "Sonuç veya satış artışı garantisi veriliyor mu?",
        answer:
          "Hayır. İş sonuçları birçok değişkene bağlıdır ve garanti edilemez. Beklentileri, ölçüm yöntemlerini ve hizmet kapsamını danışmanla önceden görüşün.",
      },
    ],
    keywords: ["e-ticaret danışmanlığı", "online mağaza danışmanlığı", "pazaryeri danışmanlığı", "e-ticaret uzmanı"],
  },
  {
    slug: "yazilim-gelistirme",
    name: "Yazılım geliştirme hizmetleri",
    shortName: "Yazılım geliştirme",
    eyebrow: "Teknoloji çözümleri",
    summary: "Web, mobil ve iş yazılımı projelerinizi deneyimli ekiplerle hayata geçirin.",
    description:
      "Yeni bir web sitesi, özel yazılım, entegrasyon veya mevcut ürününüz için geliştirme desteği mi arıyorsunuz? Projenizin hedefini ve teknik ihtiyaçlarını paylaşın; size uygun iş kapsamı ve çalışma modeli için uzmanlarla görüşün.",
    details: [
      {
        title: "Fikirden tanımlı teknik kapsama",
        description:
          "Başarılı bir yazılım projesi; kullanıcı ihtiyacının, teknik gereksinimlerin ve teslim ölçütlerinin birlikte anlaşılmasıyla başlar. İlk aşamada hedefleri ve kısıtları netleştirmek belirsizliği azaltır.",
        points: [
          "Kurumsal web sitesi ve web uygulaması geliştirme",
          "Mevcut sistemler arasında API ve yazılım entegrasyonları",
          "Mevcut ürünlerde bakım, iyileştirme ve yeni özellikler",
        ],
      },
      {
        title: "Teslimat, sahiplik ve destek koşulları",
        description:
          "Teklif ve sözleşmede kaynak kodu, fikri mülkiyet, barındırma, bakım ve garanti kapsamını açıkça tanımlayın. Üretim ortamına geçiş ve sonrasındaki destek modelini önceden planlayın.",
        points: [
          "Özellik listesi ve kabul kriterleri",
          "Takvim, ara teslimatlar ve değişiklik yönetimi",
          "Kod erişimi, dokümantasyon ve bakım sorumlulukları",
        ],
      },
    ],
    pricingFactors: [
      "İşlevlerin ve entegrasyonların sayısı/karmaşıklığı",
      "Tasarım, test ve yayına alma gereksinimleri",
      "Bakım, destek ve devam eden geliştirme kapsamı",
    ],
    benefits: [
      "Proje hedefini ve teknik gereksinimleri belirleme",
      "Uygun geliştirme yaklaşımını uzmanlarla değerlendirme",
      "Teslimat kapsamı ve çalışma planını netleştirme",
    ],
    steps: [
      "Projenizin amacını, kullanıcılarını ve mevcut altyapıyı paylaşın.",
      "Gereksinimleri ve olası çözüm yollarını teknik ekiple değerlendirin.",
      "Kapsam, takvim, bütçe ve teslimat ölçütlerini yazılı olarak netleştirin.",
    ],
    faqs: [
      {
        question: "Hangi yazılım projeleri için destek alabilirim?",
        answer:
          "Web uygulaması, kurumsal yazılım, entegrasyon ve mevcut ürün geliştirme gibi taleplerinizi iletebilirsiniz. Proje uygunluğu ve kapsamı ayrıca değerlendirilir.",
      },
      {
        question: "Yazılım projesinin ücreti nasıl belirlenir?",
        answer:
          "Ücret; gereksinimler, entegrasyonlar, teslimatlar ve zaman planına bağlıdır. Teklif öncesinde kapsamın yazılı şekilde netleştirilmesi önerilir.",
      },
      {
        question: "Proje başladıktan sonra kapsam değiştirilebilir mi?",
        answer:
          "Değişikliklerin etkisi takvim ve ücrete yansıyabilir. Süreçteki değişiklikleri yazılı olarak kayıt altına alıp sağlayıcıyla mutabık kalın.",
      },
    ],
    keywords: ["yazılım geliştirme", "özel yazılım", "web uygulaması", "yazılım danışmanlığı"],
  },
  {
    slug: "yapay-zeka-otomasyon",
    name: "Yapay zekâ ve iş süreçleri otomasyonu",
    shortName: "Yapay zekâ ve otomasyon",
    eyebrow: "Akıllı iş süreçleri",
    summary: "Tekrarlayan işleri azaltacak yapay zekâ ve otomasyon fırsatlarını keşfedin.",
    description:
      "İş süreçlerinizde tekrarlayan adımları otomatikleştirmek veya yapay zekâ çözümlerini değerlendirmek istiyorsanız hedefinizi paylaşın. Uygun kullanım alanı, veri güvenliği ve entegrasyon gereksinimleri uzmanlarla birlikte ele alınır.",
    details: [
      {
        title: "Önce otomasyona uygun süreci bulun",
        description:
          "Her iş akışı yapay zekâya uygun değildir. Tekrarlanan, ölçülebilir ve istisnaları anlaşılabilir süreçleri belirleyin; zaman, hata riski ve operasyonel etkiyi başlangıçta kaydedin.",
        points: [
          "Tekrarlayan görev ve onay adımlarının haritalanması",
          "Kullanılan yazılımlar ve entegrasyon noktalarının belirlenmesi",
          "Otomasyon dışında kalması gereken kararların tespiti",
        ],
      },
      {
        title: "Veri güvenliği ve insan denetimi",
        description:
          "Hassas veriler için erişim, saklama ve sağlayıcı koşullarını inceleyin. Çözümü önce sınırlı bir pilotta test edin; hata durumunda durdurma ve insan onayı mekanizmalarını tasarlayın.",
        points: [
          "Veri minimizasyonu ve erişim yetkilerinin belirlenmesi",
          "Test, izleme ve hata durumunda müdahale planı",
          "Yapay zekâ çıktılarında insan kontrolünün korunması",
        ],
      },
    ],
    pricingFactors: [
      "Otomatikleştirilecek süreç ve senaryo sayısı",
      "Mevcut yazılımlarla entegrasyon ihtiyacı",
      "Veri hazırlığı, güvenlik, izleme ve bakım kapsamı",
    ],
    benefits: [
      "Otomasyona uygun süreçleri belirleme",
      "Entegrasyon ve veri gereksinimlerini değerlendirme",
      "Çözümün sınırlarını ve insan denetimini planlama",
    ],
    steps: [
      "Zaman alan veya tekrarlayan iş akışınızı tarif edin.",
      "Veri, güvenlik, entegrasyon ve insan denetimi gereksinimlerini inceleyin.",
      "Pilot kapsamı, ölçüm yöntemi ve sonraki adımları belirleyin.",
    ],
    faqs: [
      {
        question: "Yapay zekâ otomasyonu hangi süreçlerde kullanılabilir?",
        answer:
          "Uygunluk, sürecin yapısına, kullanılan sistemlere ve verinin niteliğine bağlıdır. Önce süreç analizi yapılmalı ve insan denetiminin gerekli olduğu noktalar belirlenmelidir.",
      },
      {
        question: "Otomasyon tüm işleri tamamen kendi başına yapabilir mi?",
        answer:
          "Her süreç tamamen otomatikleştirilemez. Hata riski, veri hassasiyeti ve mevzuat gereksinimleri değerlendirilerek insan kontrolü gereken aşamalar korunmalıdır.",
      },
      {
        question: "İşletme verileri yapay zekâ sistemlerinde nasıl korunur?",
        answer:
          "Veri işleme, kullanılacak araçlara ve yapılandırmaya bağlıdır. Hassas veriler paylaşılmadan önce saklama, erişim, aktarım ve sağlayıcı koşullarını uzmanla netleştirin.",
      },
    ],
    keywords: ["yapay zekâ otomasyonu", "iş süreçleri otomasyonu", "AI danışmanlığı", "yapay zekâ entegrasyonu"],
  },
  {
    slug: "ozel-ders",
    image: "/images/ozel-ders.svg",
    name: "Ortaokul ve lise özel ders",
    shortName: "Özel ders",
    eyebrow: "Eğitim desteği",
    summary:
      "Ortaokul ve lise düzeyindeki tüm dersler için uzman öğretmenlerle özel ders seçeneklerini değerlendirin.",
    description:
      "Ortaokul ve lise öğrencilerine yönelik matematik, fen bilimleri, Türkçe, sosyal bilimler, yabancı dil ve diğer derslerde özel ders talebinizi iletin. Öğrencinin sınıf düzeyini, ders hedefini ve tercih ettiği çalışma biçimini paylaşın; uygun öğretmen, ders planı ve ücret doğrudan öğretmenle netleştirilsin. Ders ücreti, dersin içeriğine ve öğretmenin uzmanlık ve deneyimine göre farklılık gösterebilir.",
    details: [
      {
        title: "Ortaokul ve lise derslerine destek",
        description:
          "Öğrencinin seviyesine, okul programına ve öğrenme hedeflerine göre ders kapsamı belirlenir. Konu tekrarı, ödev desteği ve sınav hazırlığı gibi ihtiyaçları talep sırasında belirtin.",
        points: [
          "Ortaokul ve lise düzeyindeki tüm dersler için öğretmen seçenekleri",
          "Matematik, fen, Türkçe, sosyal bilimler ve yabancı dil dersleri",
          "Konu anlatımı, soru çözümü ve sınav hazırlığı ihtiyaçları",
        ],
      },
      {
        title: "Öğrenciye uygun ders planı",
        description:
          "Ders öncesinde öğrencinin sınıfını, mevcut seviyesini ve hedefini öğretmenle paylaşın. Ders süresi, sıklığı, yüz yüze veya çevrim içi çalışma biçimi ve kullanılacak materyaller birlikte kararlaştırılır.",
        points: [
          "Öğrencinin sınıf düzeyi ve öncelikli konularının belirlenmesi",
          "Ders biçimi, süresi ve haftalık çalışma planının kararlaştırılması",
          "İlerleme takibi ve veliyle iletişim beklentilerinin konuşulması",
        ],
      },
    ],
    pricingFactors: [
      "Dersin düzeyi, konusu ve öğrencinin ihtiyacı",
      "Ders süresi, sıklığı ve çalışma biçimi",
      "Öğretmenin deneyimi, konumu ve ulaşım koşulları",
    ],
    benefits: [
      "Ortaokul ve lise dersleri için uzman öğretmen seçeneklerini değerlendirme",
      "Öğrencinin hedeflerine uygun ders planı oluşturma",
      "Ücret ve ders koşullarını başlamadan önce öğretmenle netleştirme",
    ],
    steps: [
      "Öğrencinin sınıfını, ihtiyaç duyduğu dersi ve hedefini paylaşın.",
      "Uygun öğretmenle ders planını, biçimini ve sıklığını değerlendirin.",
      "Dersin ve öğretmenin özelliklerine göre değişebilen ücreti başlamadan önce öğretmenle netleştirin.",
    ],
    faqs: [
      {
        question: "Hangi sınıf ve dersler için özel ders alabilirim?",
        answer:
          "Ortaokul ve lise düzeyindeki tüm dersler için talebinizi iletebilirsiniz. Öğretmen uygunluğu ve ders kapsamı, öğrencinin ihtiyacına göre değerlendirilir.",
      },
      {
        question: "Özel ders ücreti neye göre değişir?",
        answer:
          "Ücret; dersin konusu ve düzeyi ile öğretmenin uzmanlık alanı ve deneyimine göre farklılık gösterebilir. Ders süresi, sıklığı ve çalışma biçimi de ücreti etkileyebilir. Başlamadan önce toplam ücreti öğretmenle netleştirin.",
      },
      {
        question: "Dersler yüz yüze mi yoksa çevrim içi mi yapılır?",
        answer:
          "Dersin yüz yüze veya çevrim içi yapılması öğretmenin imkânlarına ve tarafların tercihine bağlıdır. Uygun biçimi ve varsa ulaşım koşullarını önceden kararlaştırın.",
      },
    ],
    keywords: [
      "Kahramanmaraş özel ders",
      "Maraş özel ders",
      "ortaokul özel ders",
      "lise özel ders",
      "tüm dersler özel ders öğretmeni",
      "özel ders ücretleri",
    ],
  },
  {
    slug: "tercumanlik",
    image: "/images/tercumanlik.svg",
    name: "Çevirmenlik ve yeminli tercümanlık",
    shortName: "Çevirmenlik",
    eyebrow: "Dil ve belge hizmetleri",
    summary:
      "Çeviri, yeminli tercümanlık ve Osmanlıca belge transkripsiyonu taleplerinizi uzmanlarla değerlendirin.",
    description:
      "Genel çeviri, resmî belge çevirisi, yeminli tercümanlık ve Osmanlıca metinlerin transkripsiyonu için ihtiyacınızı iletin. Belgenin dilini, türünü, sayfa sayısını ve teslim tarihini belirtin; uygun uzmanlık, ücret ve teslim koşulları tercümanla netleştirilsin. Noter tasdiki veya apostil gerekiyorsa bu işlemlerin kapsamını ve ücretini ayrıca teyit edin.",
    details: [
      {
        title: "Çeviri ve yeminli tercümanlık",
        description:
          "Belgenin kullanım amacı, dili ve teslim edileceği kurum istenen çeviri türünü belirleyebilir. Başvuru veya resmî işlem öncesinde kabul koşullarını ilgili kurumdan öğrenin ve yeminli tercüman imzası ya da noter tasdiki gerekip gerekmediğini doğrulayın.",
        points: [
          "Belge ve metinler için çeviri talepleri",
          "İhtiyaca uygun dillerde yeminli tercümanlık seçenekleri",
          "Noter tasdiki, apostil ve teslim biçiminin önceden teyit edilmesi",
        ],
      },
      {
        title: "Osmanlıca transkripsiyon",
        description:
          "Osmanlı Türkçesiyle yazılmış belge, arşiv kaydı ve el yazmalarının Latin harflerine aktarılması için transkripsiyon talebi oluşturun. Belgenin görüntü kalitesi, yazı türü ve fiziksel durumu okunabilirliği ve çalışma süresini etkileyebilir.",
        points: [
          "Osmanlıca belge ve el yazmalarının Latin harflerine aktarılması",
          "Belge görselinin ve varsa bilinen tarih veya bağlamın paylaşılması",
          "Okunamayan bölümler, yazım tercihleri ve teslim formatının konuşulması",
        ],
      },
    ],
    pricingFactors: [
      "Belgenin dili, türü, uzunluğu ve içerik uzmanlığı",
      "Yeminli tercümanlık, noter tasdiki veya apostil gereksinimi",
      "Osmanlıca belgelerde görüntü kalitesi, yazı biçimi ve okunabilirlik",
      "Teslim tarihi, çıktı biçimi ve ek kontrol talepleri",
    ],
    benefits: [
      "Çeviri, yeminli tercümanlık ve Osmanlıca transkripsiyon talebini iletme",
      "Belgenin kullanım amacına uygun hizmet türünü değerlendirme",
      "Ücret, teslim tarihi ve onay gerekliliklerini iş öncesi netleştirme",
    ],
    steps: [
      "Belge türünü, kaynak ve hedef dilini, kullanım amacını ve teslim tarihini paylaşın.",
      "Yemin, noter tasdiki veya apostil gibi gereklilikleri ilgili kurumla ve tercümanla teyit edin.",
      "Ücret, teslim biçimi ve takvimi netleştirerek çalışmayı planlayın.",
    ],
    faqs: [
      {
        question: "Yeminli tercümanlık hizmeti mevcut mu?",
        answer:
          "Evet, yeminli tercümanlık talepleri için hizmet sağlayıcı seçenekleri değerlendirilebilir. Belgenin dili ve kullanım amacı için uygun tercümanlığı, yetki ve teslim koşullarını ilgili kurumla önceden teyit edin.",
      },
      {
        question: "Yeminli çeviri noter tasdikini de içerir mi?",
        answer:
          "Noter tasdiki ve apostil, yeminli tercümanlık hizmetinden ayrı işlemler olabilir ve her belge için gerekmeyebilir. Belgeyi sunacağınız kurumdan gereken şartları öğrenip işlem kapsamını ve ek ücretleri tercümanla netleştirin.",
      },
      {
        question: "Osmanlıca belgeler için transkripsiyon yapılabiliyor mu?",
        answer:
          "Evet, Osmanlıca metin ve belgeler için Latin harflerine transkripsiyon talebi iletebilirsiniz. Belgenin okunabilirliği ve durumu değerlendirilerek çalışma kapsamı, teslim süresi ve ücret belirlenir.",
      },
      {
        question: "Çeviri veya transkripsiyon ücreti nasıl belirlenir?",
        answer:
          "Ücret; dil, metnin uzunluğu ve uzmanlık düzeyi, belge okunabilirliği, teslim tarihi ve istenen ek işlemlere göre değişebilir. Sabit fiyat varsaymayın; kapsamı ve varsa noter/apostil masraflarını önceden yazılı olarak teyit edin.",
      },
    ],
    keywords: [
      "Kahramanmaraş tercüman",
      "Maraş tercüme",
      "yeminli tercüman",
      "yeminli tercüme",
      "resmî belge çevirisi",
      "Osmanlıca transkripsiyon",
      "Osmanlıca transkript",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
