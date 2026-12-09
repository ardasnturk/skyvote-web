import type { Dictionary } from "./types";

export const tr: Dictionary = {
  meta: {
    title: "{app} – Saatlik Yağmur, Rüzgâr ve Model Oylaması",
    description:
      "{app}, iPhone için ücretsiz bir hava durumu uygulaması: saat saat milimetre cinsinden yağmur, rüzgâr hızı, yönü ve hamlesi, ve tahminin ne kadar güvenilir olduğunu gösteren dört hava modelinin oylaması. Reklam yok, hesap yok, takip yok.",
  },
  nav: {
    features: "Özellikler",
    models: "Model oylaması",
    privacy: "Gizlilik",
    faq: "SSS",
    download: "İndir",
    comingSoon: "Yakında",
    language: "Dil",
    menu: "Menü",
    skip: "İçeriğe geç",
  },
  appStore: { small: "Şuradan indirin:", large: "App Store", soonSmall: "Çok yakında", soonLarge: "App Store'da" },
  footer: {
    tagline: "Saatlik yağmur, rüzgâr ve dört hava modelinin oylaması; alıştığınız hava durumu uygulaması kadar sade. Ücretsiz; reklam, hesap ve takip yok.",
    product: "Ürün",
    legal: "Yasal",
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Koşulları",
    support: "Destek",
    rights: "Tüm hakları saklıdır.",
    trademarks: "Apple, iPhone, Apple Hava Durumu ve App Store, Apple Inc.'in ticari markalarıdır.",
    data: "Hava verisi:",
  },
  home: {
    hero: {
      eyebrow: "iPhone için ücretsiz hava durumu",
      title: "Profesyonel tahminin detayı.",
      highlight: "Sade bir uygulamanın huzuru.",
      subtitle:
        "{app} saat saat ne kadar yağmur geleceğini, rüzgârın nereden estiğini ve ne kadar sert hamle yaptığını, kaç hava modelinin hemfikir olduğunu gösterir. Tek temiz ekran, sizin için önemli olana göre sıralı.",
      badges: ["Ücretsiz", "Reklamsız", "Hesap yok", "Takip yok"],
    },
    consensus: {
      label: "Model oylaması",
      sentence: "Şimdilik kuru, ama modellerin 2/4'ü 15:00 civarı hafif yağmur bekliyor.",
      models: "model yağmur bekliyor",
    },
    features: {
      eyebrow: "Neler var",
      title: "Baktığınız her şey, fazlası değil",
      subtitle: "Denizcinin, bisikletçinin ya da bahçıvanın aradığı sayılar, bir de sade hava haritaları.",
      items: [
        {
          title: "Her saat, milimetre cinsinden yağmur",
          text: "Yalnızca yüzde değil. Her saatte kaç milimetre yağacağını ve yağış ihtimalini görün; 0,1 mm çisenti ile 6 mm sağanak asla aynı görünmez.",
        },
        {
          title: "Rüzgâr, yön ve hamle",
          text: "Hız ve hamle tek grafikte; her saat rüzgârın nereye estiğini gösteren oklarla. km/s, m/s, knot ya da Beaufort seçin.",
        },
        {
          title: "Dört model, tek dürüst cümle",
          text: "ECMWF, ICON, GFS ve Météo-France ayrı ayrı tahmin yapar. {app} kaçının yağmur beklediğini sayar ve size sade bir cümleyle söyler.",
        },
        {
          title: "Dakika dakika yağmur ve uyarılar",
          text: "Apple Hava Durumu'nun sunduğu yerlerde, önümüzdeki bir saatin dakikalık yağmurunu ve resmî hava uyarılarını en üstte görürsünüz.",
        },
        {
          title: "Deniz, UV ve hava kalitesi",
          text: "Kıyıya yakın yerlerde dalga yüksekliği ve deniz suyu sıcaklığı, UV indeksi ve hava kalitesi; açıp kapatabileceğiniz kartlarda.",
        },
        {
          title: "Yerleriniz, çevrimdışı da",
          text: "Konumunuz ve kayıtlı yerleriniz, şehir aramasıyla. Son tahmin iPhone'unuzda kalır; bağlantı yokken de görürsünüz.",
        },
      ],
    },
    vote: {
      eyebrow: "Model oylaması",
      title: "Tahmin ne kadar güvenilir?",
      text: "Hava modelleri sık sık anlaşamaz; tek bir sayı bunu gizler. {app} saat saat dört modele sorar. Ekrandaki sayılar en uygun modelden (best match) gelir; üstteki cümle ise çoğunluğun ne düşündüğünü söyler.",
      points: [
        "Bir model o saatte en az 0,1 mm bekliyorsa yağmur demiş sayılır.",
        "Her modeli ayrı bir çizgi olarak görmek için yağmur kartına dokunun.",
        "Yalnızca bir model yağmur diyorsa, planınızı esnek tutmanız gerektiğini bilirsiniz.",
      ],
      sentence: "14:00 civarı yağmur başlıyor, en kuvvetlisi 16:00 civarı. Modellerin 3/4'ü hemfikir.",
      hours: "Saat",
      legend: "Yağmur bekleyen model sayısı (4 üzerinden)",
    },
    personal: {
      eyebrow: "Size göre",
      title: "Önce neyin geleceğine siz karar verin",
      text: "{app} ilk açılışta sizin için neyin önemli olduğunu sorar. Yağmur, rüzgâr, deniz, sıcaklık, UV ve hava kalitesini sürükleyerek sıralayın, ihtiyacınız olmayanı kapatın. Ana ekran bu sırayı izler; Ayarlar'dan istediğiniz zaman değiştirebilirsiniz.",
      topics: ["Yağmur", "Rüzgâr", "Deniz ve dalga", "Sıcaklık", "UV ve güneş", "Hava kalitesi"],
    },
    shots: {
      eyebrow: "İçeriden bir bakış",
      title: "Üstte sade, dokununca derin",
      captions: ["Ana ekran: cümle ve kartlarınız", "İhtiyacınız buysa önce rüzgâr", "Her model, saat saat", "Sizin için önemli olanı seçin"],
      alts: [
        "Skyvote ana ekranı: 12 derece ve açık, 'yarın 02:00 civarı yağmur olası ama 4 modelden yalnızca 2'si hemfikir' cümlesi ve saatlik milimetre gösteren yağmur kartı",
        "Rüzgâr kartı en üstte olan Skyvote ana ekranı: 17 km/s rüzgâr, kuzeydoğudan 40 km/s hamle ve saatlik yön okları",
        "Skyvote yağmur detay ekranı: 72 saatlik milimetre çubuk grafiği ve ECMWF, ICON, GFS ve Météo-France için birer çizgi",
        "Skyvote karşılama ekranı 'Senin için ne önemli?': yağmur, rüzgâr, deniz ve dalga, sıcaklık, UV ve güneş, hava kalitesi anahtarları",
      ],
    },
    privacy: {
      eyebrow: "Gizlilik",
      title: "Hava durumunuz, verileriniz değil",
      subtitle: "{app}'ta hesap, reklam, analitik ve kendi sunucumuz yok.",
      items: [
        { title: "Konum yaklaşık kalır", text: "Konumunuz hava servislerine gönderilmeden önce virgülden sonra iki basamağa (yaklaşık bir kilometre) yuvarlanır." },
        { title: "Kayıt olmak yok", text: "Hesap, e-posta ya da giriş yok. Uygulamayı açın, havayı görün." },
        { title: "Takip yok", text: "Analitik SDK'sı, reklam kimliği ya da üçüncü taraf izleyici yok." },
        { title: "iPhone'unuzda saklanır", text: "Ayarlarınız, kayıtlı yerleriniz ve son tahmin yalnızca cihazınızda durur." },
      ],
      more: "Gizlilik politikasını okuyun",
    },
    sources: {
      eyebrow: "Veri nereden geliyor",
      title: "Açık veri, kaynağıyla",
      text: "{app} ücretsiz, çünkü açık hava verisine dayanır ve onu doğrudan iPhone'unuzdan ister.",
      items: [
        {
          title: "Open-Meteo",
          text: "ECMWF, ICON, GFS ve Météo-France tahminleri; ayrıca deniz, hava kalitesi ve şehir araması. Veri: Open-Meteo.com, CC BY 4.0 lisanslı.",
        },
        {
          title: "Apple Hava Durumu",
          text: "Mevcut olan yerlerde resmî hava uyarıları ve önümüzdeki bir saatin dakikalık yağmuru. Apple WeatherKit üzerinden.",
        },
      ],
    },
    faq: {
      title: "Sorular",
      items: [
        {
          q: "Gerçekten ücretsiz mi?",
          a: "Evet. Reklam, uygulama içi satın alma ya da abonelik yok. {app} ücretsiz hava servislerini kullanır ve ödenecek bir sunucusu yoktur.",
        },
        {
          q: "Sayılar ile cümle neden bazen farklı?",
          a: "Sayılar, Open-Meteo'nun bulunduğunuz yer için en isabetli seçtiği modelden (best match) gelir. Cümle ise dört modelin çoğunluğunun ne beklediğini söyler. Anlaşmazlık olduğunda ikisini de görürsünüz; amaç da bu.",
        },
        {
          q: "Hangi iPhone'larda çalışır?",
          a: "iOS {ios} veya sonrası olan iPhone'larda. iPad'de de iPhone düzeniyle çalışır.",
        },
        {
          q: "Hangi diller var?",
          a: "Türkçe ve İngilizce.",
        },
        {
          q: "Konumumu paylaşmak zorunda mıyım?",
          a: "Hayır. İzin vermezseniz şehir arayıp yer kaydedebilirsiniz.",
        },
        {
          q: "Ne zaman çıkıyor?",
          a: "Yakında. {app} test aşamasında ve App Store'a geliyor.",
        },
      ],
    },
    cta: {
      title: "Yağmur yağacak mı, ve bu ne kadar kesin, bilin.",
      subtitle: "{app} çok yakında App Store'da. Ücretsiz; reklam ve hesap yok.",
    },
  },
  legal: {
    updated: "Son güncelleme: 8 Aralık 2026",
    back: "Ana sayfaya dön",
    privacyTitle: "Gizlilik Politikası",
    privacyIntro:
      "Bu politika, {developer} tarafından geliştirilen iPhone uygulaması {app}'un (“{app}”, “uygulama”) bilgileri nasıl işlediğini açıklar. Kısaca: hesap, reklam, analitik, takip ve kendi sunucumuz yok. Tahmini göstermek için uygulama iki hava servisine yaklaşık bir konum gönderir; cihazınızdan çıkan tek şey budur.",
    privacySections: [
      {
        title: "1. Uygulamanın yapmadıkları",
        paragraphs: [
          "{app}'ta kullanıcı hesabı yoktur; adınızı, e-posta adresinizi ya da telefon numaranızı asla istemez. Reklam göstermez, analitik ya da reklam SDK'sı içermez, reklam kimliğini kullanmaz ve sizi uygulamalar ya da web siteleri arasında takip etmez. Kişisel veri satmaz ya da paylaşmaz.",
          "Geliştirici olarak uygulama için bir sunucu çalıştırmıyoruz. Konumunuz, kayıtlı yerleriniz ya da ayarlarınız bize ulaşmaz.",
        ],
      },
      {
        title: "2. Konum",
        paragraphs: [
          "İzin verirseniz {app}, bulunduğunuz yerin tahminini göstermek için konumunuzu yalnızca uygulama kullanılırken (“Uygulamayı Kullanırken”) kullanır. Uygulama arka planda konum erişimi istemez.",
          "Kesin konumunuz yalnızca cihazınızda kullanılır. Herhangi bir istek iPhone'unuzdan çıkmadan önce koordinatlar virgülden sonra iki basamağa, yani yaklaşık bir kilometreye yuvarlanır. Aşağıdaki hava servislerine yalnızca bu yuvarlanmış koordinatlar gönderilir.",
          "Konum erişimini iOS Ayarlar uygulamasından istediğiniz zaman reddedebilir ya da geri alabilirsiniz. {app}'u şehir arayarak kullanmaya devam edebilirsiniz.",
        ],
      },
      {
        title: "3. Hava servisleri",
        paragraphs: [
          "Open-Meteo (https://open-meteo.com/): uygulama, yuvarlanmış koordinatlar için birkaç hava modelinin tahminini, deniz ve hava kalitesi verisini ister. Şehir aradığınızda, farklı bölgelerdeki aynı adlı yerleri listeleyebilmek için yazdığınız ad Open-Meteo konum arama servisine de gönderilir. Ana ekran widget'ları da gösterdikleri yerin yuvarlanmış koordinatları için aynı tahminleri arka planda Open-Meteo'dan ister. Hava haritasını açtığınızda uygulama, baktığınız bölgeyi kaplayan bir nokta ızgarası için tahmin ve hava kalitesi verisi ister (yuvarlanmış koordinatlar; sizin konumunuz değil). Open-Meteo'nun gizlilik politikası geçerlidir: https://open-meteo.com/en/terms",
          "Apple WeatherKit: uygulama, yuvarlanmış koordinatlar için resmî hava uyarılarını ve mevcutsa önümüzdeki bir saatin dakikalık yağmurunu ister. Apple'ın gizlilik politikası geçerlidir: https://www.apple.com/legal/privacy/",
          "Apple Haritalar (MapKit): şehir aradığınızda, yazdığınız metin eşleşen yerleri bulmak için Apple'a gönderilir; mevcut konumunuzun yer adını bulmak için de yuvarlanmış koordinatları Apple'a gönderilir. Apple'ın gizlilik politikası geçerlidir: https://www.apple.com/legal/privacy/",
          "Bu istekler doğrudan cihazınızdan yapılır. Her internet isteği gibi, yanıtlayan servise cihazınızın IP adresini gösterir. İsteklerle birlikte hesap, kimlik ya da başka kişisel veri gönderilmez.",
        ],
      },
      {
        title: "4. Cihazınızda saklanan veriler",
        paragraphs: [
          "Ayarlarınız (birimler, konu sıranız, dil), kayıtlı yerleriniz ve en son tahminler, uygulamanın hızlı ve çevrimdışı çalışması için yalnızca iPhone'unuzda saklanır. Uygulama bunları hiçbir yere yüklemez. Uygulamayı silmek bu verileri de siler.",
        ],
      },
      {
        title: "5. Apple'ın bizimle paylaşabileceği veriler",
        paragraphs: [
          "iPhone ayarlarınızda analizleri uygulama geliştiricileriyle paylaşmayı seçtiyseniz, Apple bize App Store Connect üzerinden toplu ve anonim kullanım ve çökme verileri verebilir. Bunları yalnızca hataları düzeltmek için kullanırız. Bunu Ayarlar › Gizlilik ve Güvenlik › Analizler ve İyileştirmeler bölümünden kapatabilirsiniz.",
          "Uygulama, Apple'ın standart puanlama istemiyle sizden puan isteyebilir. Puanlar ve yorumlar Apple tarafından işlenir.",
        ],
      },
      {
        title: "6. Destek e-postaları",
        paragraphs: [
          "{email} adresine yazarsanız e-posta adresinizi ve yazdıklarınızı alırız ve yalnızca size yanıt vermek için kullanırız. Sizi hiçbir e-posta listesine eklemeyiz.",
        ],
      },
      {
        title: "7. Çocuklar",
        paragraphs: ["{app}, çocuklar dahil kimseden bilerek kişisel bilgi toplamaz."],
      },
      {
        title: "8. Değişiklikler",
        paragraphs: [
          "Bu politika değişirse bu sayfayı ve üstteki tarihi güncelleriz. Uygulama verileri farklı işlemeye başlarsa politika, o sürüm yayımlanmadan önce güncellenir.",
        ],
      },
      {
        title: "9. İletişim",
        paragraphs: ["Gizlilikle ilgili sorular: {email}"],
      },
    ],
    termsTitle: "Kullanım Koşulları",
    termsIntro:
      "Bu koşullar, {developer} tarafından geliştirilen {app} iPhone uygulaması ve bu web sitesi için geçerlidir. {app}'u kullanarak bu koşulları kabul etmiş olursunuz. Apple'ın Standart Lisanslı Uygulama Son Kullanıcı Lisans Sözleşmesi de (https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) geçerlidir.",
    termsSections: [
      {
        title: "1. Uygulama",
        paragraphs: [
          "{app} ücretsizdir. Reklam, uygulama içi satın alma ya da abonelik yoktur. Üçüncü taraf servislerden gelen hava tahminlerini ve ilgili bilgileri gösterir.",
        ],
      },
      {
        title: "2. Tahminler yanlış olabilir",
        paragraphs: [
          "Hava tahminleri öngörüdür, garanti değildir. Veriler hatalı, eksik, güncelliğini yitirmiş ya da erişilemez olabilir; farklı hava modelleri birbirinden farklı sonuçlar verebilir. Model oylaması modellerin ne kadar hemfikir olduğunu gösterir; kesinliğin ölçüsü değildir.",
          "Güvenliğin kritik olduğu kararlarda, örneğin denizde, dağda, havada, şiddetli hava koşullarında ya da can, sağlık veya mal tehlikedeyken {app}'a güvenmeyin. Her zaman ulusal meteoroloji servisinizin resmî tahminlerini ve uyarılarını kontrol edin, yerel yetkililerin talimatlarına uyun. Uygulamada gösterilen uyarılar gecikebilir, eksik olabilir ya da hiç görünmeyebilir.",
        ],
      },
      {
        title: "3. Veri kaynakları ve atıf",
        paragraphs: [
          "Hava verisi: Open-Meteo.com (https://open-meteo.com/), Creative Commons Atıf 4.0 (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/) lisansıyla. Temel model verileri ECMWF, DWD (ICON), NOAA (GFS) ve Météo-France gibi ulusal hava servislerinden gelir.",
          "Hava uyarıları ve dakikalık yağmur Apple Hava Durumu tarafından sağlanır. Veri kaynakları ve yasal atıf: https://developer.apple.com/weatherkit/data-source-attribution/",
          "{app}'un Open-Meteo, Apple ya da herhangi bir hava servisiyle bağlantısı yoktur ve bunlar tarafından onaylanmamıştır.",
        ],
      },
      {
        title: "4. Kabul edilebilir kullanım",
        paragraphs: [
          "{app}'u kişisel ve ticari olmayan amaçlarla kullanın. Uygulamanın verilerini toplu olarak çekmeye, yasanın izin verdiğinin ötesinde tersine mühendislik yapmaya ya da veri sağlayıcılarının koşullarını ihlal edecek şekilde kullanmaya çalışmayın.",
        ],
      },
      {
        title: "5. Garanti yokluğu ve sorumluluğun sınırlandırılması",
        paragraphs: [
          "{app} “olduğu gibi” ve “mevcut olduğu şekilde”, hiçbir garanti olmaksızın sunulur. Yasanın izin verdiği ölçüde {developer}, uygulamanın ya da verilerinin kullanımından veya bunlara güvenilmesinden doğan hiçbir kayıp ya da zarardan sorumlu değildir. Bu koşullardaki hiçbir şey, tüketici mevzuatı kapsamında sınırlanamayan haklarınızı sınırlamaz.",
        ],
      },
      {
        title: "6. Değişiklikler",
        paragraphs: [
          "Uygulama, özellikleri ve bu koşullar değişebilir. Üstteki tarih en son sürümü gösterir. Bir değişiklikten sonra {app}'u kullanmaya devam etmeniz, güncellenmiş koşulları kabul ettiğiniz anlamına gelir.",
        ],
      },
      {
        title: "7. İletişim",
        paragraphs: ["Bu koşullarla ilgili sorular: {email}"],
      },
    ],
  },
  support: {
    title: "Destek",
    intro: "Bir şey çalışmıyor mu, bir yer yanlış hava mı gösteriyor, ya da bir fikriniz mi var? Bize yazın, size dönelim.",
    emailLabel: "E-posta",
    emailHint: "Lütfen iPhone modelinizi, iOS sürümünüzü ve tahminle ilgiliyse yeri ve saati belirtin.",
    faqTitle: "Sık sorulanlar",
    topics: [
      {
        title: "Tahmin yanlış çıktı",
        text: "Tahminler öngörüdür ve modeller bazen yanılır. Model oylamasına bakın: dört modelden yalnızca bir ya da ikisi yağmur bekliyorsa tahmin belirsizdir. Her modeli görmek için yağmur kartına dokunun.",
      },
      {
        title: "Önce neyin geleceğini değiştirmek",
        text: "Uygulamada Ayarlar'ı açıp yağmur, rüzgâr, deniz, sıcaklık, UV ve hava kalitesini yeniden sıralayın ya da kartları kapatın. Ana ekran sıranızı izler.",
      },
      {
        title: "Konum çalışmıyor",
        text: "iOS Ayarlar › Gizlilik ve Güvenlik › Konum Servisleri'nden {app} için konuma izin verin ya da bir şehir arayıp yer olarak kaydedin.",
      },
      {
        title: "Dakikalık yağmur ya da uyarı yok",
        text: "Bunlar Apple Hava Durumu'ndan gelir ve her ülkede mevcut değildir. Olmadıkları yerde kart gizlenir, uygulamanın geri kalanı normal çalışır.",
      },
      {
        title: "Birimler",
        text: "Uygulamanın Ayarlar bölümünden °C ya da °F, rüzgâr için km/s, m/s, knot ya da Beaufort, yağmur için mm ya da inç seçin.",
      },
      {
        title: "Çevrimdışı",
        text: "Son tahmin iPhone'unuzda saklanır; bağlantı yokken de görebilirsiniz. Tekrar çevrimiçi olduğunuzda yenilenir.",
      },
    ],
  },
};
