export type Locale = 'tr' | 'en'

export interface NavItem {
  label: string
  href: string
}

export interface TrustItem {
  title: string
  description: string
  icon: string
}

export interface ServiceItem {
  slug: string
  title: string
  description: string
  image: string
}

export interface TimelineItem {
  title: string
  description: string
}

export interface ResultItem {
  title: string
  description: string
  beforeImage: string
  afterImage: string
}

export interface VideoItem {
  title: string
  description: string
  poster: string
  embedUrl: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface SeoItem {
  title: string
  description: string
}

export interface SiteContent {
  localeLabel: string
  brandTagline: string
  nav: {
    links: NavItem[]
    cta: string
  }
  common: {
    freeAnalysis: string
    whatsappWrite: string
    viewResults: string
    detail: string
    dm: string
    istanbul: string
  }
  hero: {
    eyebrow: string
    title: string
    subtitle: string
  }
  trust: {
    title: string
    subtitle: string
    items: TrustItem[]
  }
  services: {
    title: string
    subtitle: string
    items: ServiceItem[]
  }
  timeline: {
    title: string
    subtitle: string
    items: TimelineItem[]
  }
  results: {
    title: string
    subtitle: string
    beforeLabel: string
    afterLabel: string
    items: ResultItem[]
  }
  videos: {
    title: string
    subtitle: string
    modalLabel: string
    items: VideoItem[]
  }
  faq: {
    title: string
    subtitle: string
    items: FaqItem[]
  }
  contactBand: {
    title: string
    subtitle: string
    whatsapp: string
    dm: string
    location: string
  }
  footer: {
    description: string
    rights: string
    linksTitle: string
    contactTitle: string
  }
  collectionsPage: {
    title: string
    subtitle: string
  }
  aboutPage: {
    title: string
    subtitle: string
    bodyOne: string
    bodyTwo: string
  }
  contactPage: {
    title: string
    subtitle: string
    cardTitle: string
    phoneLabel: string
    emailLabel: string
    whatsappLabel: string
    locationLabel: string
  }
  productPage: {
    overviewTitle: string
    processTitle: string
    processItems: string[]
    followupTitle: string
    followupItems: string[]
    relatedTitle: string
  }
  notFound: {
    title: string
    description: string
    action: string
  }
  seo: {
    home: SeoItem
    collections: SeoItem
    about: SeoItem
    contact: SeoItem
    product: SeoItem
    notFound: SeoItem
  }
}

const commonResults: ResultItem[] = [
  {
    title: '12 Ay Sonuç',
    description: 'DHI ile doğal saç çizgisi ve dengeli yoğunluk.',
    beforeImage: '/esterbo/photos/result-before-1.jpg',
    afterImage: '/esterbo/photos/result-after-1.jpg',
  },
  {
    title: '9 Ay Sonuç',
    description: 'Ön hat ve tepe bölgesinde görünür güçlenme.',
    beforeImage: '/esterbo/photos/result-before-2.jpg',
    afterImage: '/esterbo/photos/result-after-2.jpg',
  },
  {
    title: '8 Ay Sonuç',
    description: 'Kişiye özel planlanan doğal geçişler.',
    beforeImage: '/esterbo/photos/result-before-3.jpg',
    afterImage: '/esterbo/photos/result-after-3.jpg',
  },
]

export const siteContent: Record<Locale, SiteContent> = {
  tr: {
    localeLabel: 'TR',
    brandTagline: 'DOĞRU KARAR, DOĞRU ELLERLE BAŞLAR.',
    nav: {
      links: [
        { label: 'Ana Sayfa', href: '/' },
        { label: 'DHI Saç Ekimi', href: '/koleksiyonlar' },
        { label: 'Süreç', href: '/hakkimizda#surec' },
        { label: 'Sonuçlar', href: '/#sonuclar' },
        { label: 'İletişim', href: '/iletisim' },
      ],
      cta: 'Ücretsiz Analiz',
    },
    common: {
      freeAnalysis: 'Ücretsiz Analiz',
      whatsappWrite: "WhatsApp'tan Yazın",
      viewResults: 'Sonuçları Gör',
      detail: 'Detay',
      dm: 'Instagram DM',
      istanbul: 'İstanbul',
    },
    hero: {
      eyebrow: 'esterbo | Sağlık Turizmi',
      title: 'DHI Saç Ekimi & Sağlık Turizmi Koordinasyonu',
      subtitle:
        'İstanbul merkezli uzman ekip ve uçtan uca koordinasyon ile kişiye özel plan, güvenli süreç ve doğal sonuç odaklı yaklaşım.',
    },
    trust: {
      title: 'Güven Veren Yaklaşım',
      subtitle: 'Her adımda medikal standartlar, net planlama ve takip.',
      items: [
        {
          title: 'Doğal Saç Çizgisi',
          description: 'Yüz yapınıza uygun, doğal görünen ön hat tasarımı.',
          icon: '01',
        },
        {
          title: 'Yüksek Yoğunluk',
          description: 'Greft planlamasıyla dengeli ve güçlü görünüm hedefi.',
          icon: '02',
        },
        {
          title: 'Uzman Ekip',
          description: 'Tecrübeli medikal kadro ve steril operasyon ortamı.',
          icon: '03',
        },
        {
          title: 'Takip & Koordinasyon',
          description: 'İşlem öncesi ve sonrası kesintisiz danışman desteği.',
          icon: '04',
        },
      ],
    },
    services: {
      title: 'Hizmetler',
      subtitle: 'DHI odaklı saç ekimi ve sağlık turizmi planlama çözümleri.',
      items: [
        {
          slug: 'dhi-sac-ekimi',
          title: 'DHI Saç Ekimi',
          description: 'Doğrudan implantasyon tekniğiyle kontrollü ve doğal sonuç planlaması.',
          image: '/esterbo/photos/service-dhi.jpg',
        },
        {
          slug: 'sakal-ekimi',
          title: 'Sakal Ekimi',
          description: 'Yüz oranına uygun yoğunluk ve çizgi tasarımıyla sakal restorasyonu.',
          image: '/esterbo/photos/service-beard.jpg',
        },
        {
          slug: 'kas-ekimi',
          title: 'Kaş Ekimi',
          description: 'Doğal yön ve açı planlaması ile kaş hattı güçlendirme uygulaması.',
          image: '/esterbo/photos/service-eyebrow.jpg',
        },
        {
          slug: 'estetik-ve-saglik-turizmi-planlama',
          title: 'Estetik Uygulamalar & Sağlık Turizmi',
          description: 'Transfer, konaklama ve klinik koordinasyonunu içeren planlama desteği.',
          image: '/esterbo/photos/service-aesthetic.jpg',
        },
      ],
    },
    timeline: {
      title: 'Süreç',
      subtitle: 'İlk değerlendirmeden sonuç takibine kadar net yol haritası.',
      items: [
        {
          title: '1) Ücretsiz Ön Değerlendirme',
          description: 'Fotoğraf analizi ile ihtiyaçların belirlenmesi.',
        },
        {
          title: '2) Planlama',
          description: 'Uygun tarih, otel/transfer ve operasyon planının netleştirilmesi.',
        },
        {
          title: '3) Operasyon Günü',
          description: 'DHI prosedürü, konfor ve medikal güvenlik standartlarıyla uygulanır.',
        },
        {
          title: '4) Kontroller & Takip',
          description: 'İlk yıkama, bakım önerileri ve düzenli kontrol süreci.',
        },
        {
          title: '5) Sonuç Süreci',
          description: 'Ay bazlı gelişim takibi ve sonuç değerlendirmesi.',
        },
      ],
    },
    results: {
      title: 'Before / After Sonuçlar',
      subtitle: 'Grid düzeninde gerçek süreçlerden örnek görünüm kartları.',
      beforeLabel: 'BEFORE',
      afterLabel: 'AFTER',
      items: commonResults,
    },
    videos: {
      title: 'Video İçerikleri',
      subtitle: 'Ürün başlıklarına göre video içeriklerini inceleyin.',
      modalLabel: 'Videoyu Aç',
      items: [
        {
          title: 'DHI Saç Ekimi',
          description: 'DHI saç ekimi planlama ve operasyon adımları.',
          poster: '/esterbo/photos/service-dhi.jpg',
          embedUrl: 'https://www.youtube.com/embed/4fEczeAq_YA',
        },
        {
          title: 'Sakal Ekimi',
          description: 'Sakal ekimi uygulama detayları ve süreç akışı.',
          poster: '/esterbo/photos/service-beard.jpg',
          embedUrl: 'https://www.youtube.com/embed/h8bS9eA4Xzk',
        },
        {
          title: 'Kaş Ekimi',
          description: 'Kaş ekimi tasarım ve uygulama süreci.',
          poster: '/esterbo/photos/service-eyebrow.jpg',
          embedUrl: 'https://www.youtube.com/embed/BgtD9OtrRqw',
        },
        {
          title: 'Estetik & Sağlık Turizmi Planlama',
          description: 'Transfer, konaklama ve klinik koordinasyon özeti.',
          poster: '/esterbo/photos/service-aesthetic.jpg',
          embedUrl: 'https://www.youtube.com/embed/xfiKlBD5gaU',
        },
      ],
    },
    faq: {
      title: 'Sık Sorulan Sorular',
      subtitle: 'Saç ekimi ve sağlık turizmi süreci hakkında temel sorular.',
      items: [
        {
          question: 'İşlem acı verir mi?',
          answer: 'Lokal anestezi ile konfor korunur. Kişisel hassasiyet değişebilir ancak süreç kontrol altındadır.',
        },
        {
          question: 'İyileşme süresi ne kadar?',
          answer: 'İlk günlerde hafif kabuklanma normaldir. Kişiye göre 7-10 gün içinde günlük yaşama rahat dönüş olur.',
        },
        {
          question: 'Kimler için uygundur?',
          answer: 'Saç dökülme tipi, donör alan durumu ve genel sağlık değerlendirmesi sonrası uygunluk netleşir.',
        },
        {
          question: 'Sonuçlar ne zaman görünür?',
          answer: 'İlk görünür gelişim 3-4 ayda başlar, sonuçlar çoğunlukla 10-12 ayda oturur.',
        },
        {
          question: 'İstanbul ulaşım ve konaklama desteği var mı?',
          answer: 'Evet. Transfer, otel ve klinik randevu planlaması tek akışta koordine edilir.',
        },
        {
          question: 'Fiyat bilgisi nasıl veriliyor?',
          answer: 'Fotoğraf analizi sonrası kişiye özel plan ve greft ihtiyacına göre ücretsiz ön bilgilendirme yapılır.',
        },
        {
          question: 'DHI tekniği neden tercih ediliyor?',
          answer: 'Kanal açma ve ekim aşamasını kontrollü şekilde birleştirerek doğal açı ve yoğunluk planlamasına katkı sağlar.',
        },
        {
          question: 'Operasyon sonrası takip var mı?',
          answer: 'Evet. Kontroller, bakım tavsiyeleri ve sonuç süreci düzenli olarak takip edilir.',
        },
      ],
    },
    contactBand: {
      title: 'Fotoğraf gönderin, ücretsiz analiz yapalım.',
      subtitle: 'WhatsApp veya DM üzerinden hızlı ön değerlendirme alın.',
      whatsapp: 'WhatsApp ile İletişim',
      dm: 'Instagram DM: @esterbo',
      location: 'Lokasyon: İstanbul',
    },
    footer: {
      description: 'DHI saç ekimi ve sağlık turizmi koordinasyonunda güvenilir planlama.',
      rights: '© 2026 esterbo. Tüm hakları saklıdır.',
      linksTitle: 'Hızlı Erişim',
      contactTitle: 'İletişim',
    },
    collectionsPage: {
      title: 'DHI Odaklı Hizmetler',
      subtitle: 'Saç ekimi ve koordinasyon hizmetlerimizi sade kart yapısıyla inceleyin.',
    },
    aboutPage: {
      title: 'Süreç ve Koordinasyon',
      subtitle: 'Esterbo, işlem öncesinden sonuç takibine kadar planlı bir sağlık turizmi akışı sunar.',
      bodyOne:
        'İlk aşamada fotoğraf analizi ile saç yapısı ve beklenti değerlendirilir. Ardından operasyon, konaklama ve transfer süreci size özel planlanır.',
      bodyTwo:
        'Operasyon sonrası ilk yıkama, bakım önerileri ve periyodik takip adımlarıyla süreç şeffaf şekilde ilerler.',
    },
    contactPage: {
      title: 'İletişim & Ücretsiz Analiz',
      subtitle: 'Fotoğraflarınızı paylaşın, kısa sürede size özel planlama geri bildirimi alın.',
      cardTitle: 'Bize Ulaşın',
      phoneLabel: 'Telefon',
      emailLabel: 'E-posta',
      whatsappLabel: 'WhatsApp',
      locationLabel: 'Lokasyon',
    },
    productPage: {
      overviewTitle: 'Hizmet Özeti',
      processTitle: 'Süreç Adımları',
      processItems: ['Ön analiz', 'Planlama', 'Operasyon', 'Kontrol', 'Takip'],
      followupTitle: 'Takip Notları',
      followupItems: [
        'İşlem sonrası bakım yönergeleri paylaşılır.',
        'Ay bazlı gelişim kontrolü yapılır.',
        'WhatsApp üzerinden hızlı iletişim desteği sağlanır.',
      ],
      relatedTitle: 'Diğer Hizmetler',
    },
    notFound: {
      title: 'Sayfa Bulunamadı',
      description: 'Aradığınız içerik taşınmış veya kaldırılmış olabilir.',
      action: 'Ana Sayfaya Dön',
    },
    seo: {
      home: {
        title: 'esterbo | DHI Saç Ekimi & Sağlık Turizmi',
        description: 'İstanbul merkezli DHI saç ekimi ve sağlık turizmi koordinasyonu. Ücretsiz analiz için WhatsApp üzerinden ulaşın.',
      },
      collections: {
        title: 'Hizmetler | esterbo',
        description: 'DHI saç ekimi, sakal ekimi, kaş ekimi ve estetik planlama hizmetlerini inceleyin.',
      },
      about: {
        title: 'Süreç | esterbo',
        description: 'Ücretsiz değerlendirmeden sonuç takibine kadar esterbo süreç akışını inceleyin.',
      },
      contact: {
        title: 'İletişim | esterbo',
        description: 'İstanbul lokasyonlu esterbo ile WhatsApp veya DM üzerinden ücretsiz analiz başlatın.',
      },
      product: {
        title: 'Hizmet Detayı | esterbo',
        description: 'Seçili hizmetin süreç adımları ve takip detaylarını görüntüleyin.',
      },
      notFound: {
        title: 'Sayfa Bulunamadı | esterbo',
        description: 'İstenen sayfa bulunamadı. Ana sayfadan devam edebilirsiniz.',
      },
    },
  },
  en: {
    localeLabel: 'EN',
    brandTagline: 'THE RIGHT DECISION STARTS WITH THE RIGHT HANDS.',
    nav: {
      links: [
        { label: 'Home', href: '/' },
        { label: 'DHI Hair Transplant', href: '/koleksiyonlar' },
        { label: 'Process', href: '/hakkimizda#surec' },
        { label: 'Results', href: '/#sonuclar' },
        { label: 'Contact', href: '/iletisim' },
      ],
      cta: 'Free Analysis',
    },
    common: {
      freeAnalysis: 'Free Analysis',
      whatsappWrite: 'Message on WhatsApp',
      viewResults: 'View Results',
      detail: 'Detail',
      dm: 'Instagram DM',
      istanbul: 'Istanbul',
    },
    hero: {
      eyebrow: 'esterbo | Medical Tourism',
      title: 'DHI Hair Transplant & Medical Tourism Coordination',
      subtitle:
        'Istanbul-based expert team with end-to-end coordination, personalized planning, safe process, and natural outcome focus.',
    },
    trust: {
      title: 'Trust-Focused Approach',
      subtitle: 'Medical standards, clear planning, and continuous follow-up at every step.',
      items: [
        {
          title: 'Natural Hairline',
          description: 'Front-line design aligned with your facial structure.',
          icon: '01',
        },
        {
          title: 'High Density',
          description: 'Balanced and strong look through graft planning.',
          icon: '02',
        },
        {
          title: 'Expert Team',
          description: 'Experienced medical staff and sterile operation setting.',
          icon: '03',
        },
        {
          title: 'Follow-up & Coordination',
          description: 'Continuous support before and after the procedure.',
          icon: '04',
        },
      ],
    },
    services: {
      title: 'Services',
      subtitle: 'DHI-focused transplant and medical tourism planning services.',
      items: [
        {
          slug: 'dhi-sac-ekimi',
          title: 'DHI Hair Transplant',
          description: 'Controlled implantation planning for natural results.',
          image: '/esterbo/photos/service-dhi.jpg',
        },
        {
          slug: 'sakal-ekimi',
          title: 'Beard Transplant',
          description: 'Beard restoration with density and line design.',
          image: '/esterbo/photos/service-beard.jpg',
        },
        {
          slug: 'kas-ekimi',
          title: 'Eyebrow Transplant',
          description: 'Natural angle and direction planning for stronger brows.',
          image: '/esterbo/photos/service-eyebrow.jpg',
        },
        {
          slug: 'estetik-ve-saglik-turizmi-planlama',
          title: 'Aesthetic & Medical Tourism',
          description: 'Coordination support including transfer, stay, and clinic planning.',
          image: '/esterbo/photos/service-aesthetic.jpg',
        },
      ],
    },
    timeline: {
      title: 'Process',
      subtitle: 'A clear roadmap from first evaluation to long-term follow-up.',
      items: [
        {
          title: '1) Free Pre-Evaluation',
          description: 'Need analysis through photo assessment.',
        },
        {
          title: '2) Planning',
          description: 'Date, hotel/transfer, and operation plan are finalized.',
        },
        {
          title: '3) Operation Day',
          description: 'DHI procedure is performed under medical safety standards.',
        },
        {
          title: '4) Controls & Follow-up',
          description: 'First wash, care guidance, and regular check-ins.',
        },
        {
          title: '5) Result Timeline',
          description: 'Monthly progress tracking and result evaluation.',
        },
      ],
    },
    results: {
      title: 'Before / After Results',
      subtitle: 'Outcome cards presented in an Instagram-style grid.',
      beforeLabel: 'BEFORE',
      afterLabel: 'AFTER',
      items: commonResults,
    },
    videos: {
      title: 'Video Section',
      subtitle: 'Review videos aligned with each service title.',
      modalLabel: 'Open Video',
      items: [
        {
          title: 'DHI Hair Transplant',
          description: 'Planning and operation flow for DHI hair transplant.',
          poster: '/esterbo/photos/service-dhi.jpg',
          embedUrl: 'https://www.youtube.com/embed/4fEczeAq_YA',
        },
        {
          title: 'Beard Transplant',
          description: 'Application details and process flow for beard transplant.',
          poster: '/esterbo/photos/service-beard.jpg',
          embedUrl: 'https://www.youtube.com/embed/h8bS9eA4Xzk',
        },
        {
          title: 'Eyebrow Transplant',
          description: 'Design and procedure process for eyebrow transplant.',
          poster: '/esterbo/photos/service-eyebrow.jpg',
          embedUrl: 'https://www.youtube.com/embed/BgtD9OtrRqw',
        },
        {
          title: 'Aesthetic & Medical Tourism Planning',
          description: 'Summary of transfer, accommodation, and clinic coordination.',
          poster: '/esterbo/photos/service-aesthetic.jpg',
          embedUrl: 'https://www.youtube.com/embed/xfiKlBD5gaU',
        },
      ],
    },
    faq: {
      title: 'Frequently Asked Questions',
      subtitle: 'Core questions about hair transplant and medical tourism.',
      items: [
        {
          question: 'Is the procedure painful?',
          answer: 'Comfort is maintained with local anesthesia. Sensitivity differs by person but the process is controlled.',
        },
        {
          question: 'How long is the recovery?',
          answer: 'Mild crusting is normal in early days. Most people return to daily life within 7-10 days.',
        },
        {
          question: 'Who is eligible?',
          answer: 'Eligibility is confirmed after assessing hair loss pattern, donor area, and overall health.',
        },
        {
          question: 'When do results appear?',
          answer: 'Visible progress starts around month 3-4; final outcomes are usually seen by month 10-12.',
        },
        {
          question: 'Do you support travel and accommodation in Istanbul?',
          answer: 'Yes. Transfer, hotel, and clinic appointment planning are coordinated in one flow.',
        },
        {
          question: 'How is pricing shared?',
          answer: 'After photo analysis, a personalized plan and graft-based estimate are provided free of charge.',
        },
        {
          question: 'Why is DHI preferred?',
          answer: 'It enables controlled angle and density planning by combining implantation steps effectively.',
        },
        {
          question: 'Is there post-op follow-up?',
          answer: 'Yes. Check-ins, care recommendations, and progress monitoring continue regularly.',
        },
      ],
    },
    contactBand: {
      title: 'Send your photos and get a free analysis.',
      subtitle: 'Receive a quick pre-evaluation via WhatsApp or DM.',
      whatsapp: 'Contact on WhatsApp',
      dm: 'Instagram DM: @esterbo',
      location: 'Location: Istanbul',
    },
    footer: {
      description: 'Reliable planning for DHI hair transplant and medical tourism.',
      rights: '© 2026 esterbo. All rights reserved.',
      linksTitle: 'Quick Links',
      contactTitle: 'Contact',
    },
    collectionsPage: {
      title: 'DHI-Focused Services',
      subtitle: 'Explore transplant and coordination services in a clean card layout.',
    },
    aboutPage: {
      title: 'Process & Coordination',
      subtitle: 'Esterbo delivers a structured medical tourism journey from consultation to follow-up.',
      bodyOne:
        'In the first stage, hair structure and expectations are evaluated through photo analysis. Then operation, stay, and transfer are planned for your case.',
      bodyTwo:
        'After the operation, first wash, care recommendations, and periodic follow-ups keep the process transparent.',
    },
    contactPage: {
      title: 'Contact & Free Analysis',
      subtitle: 'Share your photos and receive a personalized planning response quickly.',
      cardTitle: 'Reach Us',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      locationLabel: 'Location',
    },
    productPage: {
      overviewTitle: 'Service Overview',
      processTitle: 'Process Steps',
      processItems: ['Pre-analysis', 'Planning', 'Operation', 'Control', 'Follow-up'],
      followupTitle: 'Follow-up Notes',
      followupItems: [
        'Post-op care instructions are shared clearly.',
        'Monthly progress checks are provided.',
        'Fast communication support via WhatsApp remains active.',
      ],
      relatedTitle: 'Other Services',
    },
    notFound: {
      title: 'Page Not Found',
      description: 'The content may have been moved or removed.',
      action: 'Back to Home',
    },
    seo: {
      home: {
        title: 'esterbo | DHI Hair Transplant & Medical Tourism',
        description: 'Istanbul-based DHI hair transplant and medical tourism coordination. Contact us on WhatsApp for a free analysis.',
      },
      collections: {
        title: 'Services | esterbo',
        description: 'Explore DHI hair transplant, beard transplant, eyebrow transplant, and aesthetic planning services.',
      },
      about: {
        title: 'Process | esterbo',
        description: 'Review the esterbo flow from free evaluation to result follow-up.',
      },
      contact: {
        title: 'Contact | esterbo',
        description: 'Start your free analysis with esterbo via WhatsApp or Instagram DM.',
      },
      product: {
        title: 'Service Detail | esterbo',
        description: 'See process steps and follow-up details for the selected service.',
      },
      notFound: {
        title: 'Page Not Found | esterbo',
        description: 'Requested page was not found. Continue from home.',
      },
    },
  },
}

export const defaultLocale: Locale = 'tr'
