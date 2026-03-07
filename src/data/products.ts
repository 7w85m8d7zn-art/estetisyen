export interface Product {
  id: string
  slug: string
  category: 'dhi' | 'beard' | 'eyebrow' | 'aesthetic'
  name: string
  shortDescription: string
  description: string
  image: string
  gallery: string[]
  video: {
    title: string
    description: string
    poster: string
    embedUrl: string
  }
  estimatedDuration: string
  resultTimeline: string
  highlights: string[]
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'dhi-sac-ekimi',
    category: 'dhi',
    name: 'DHI Saç Ekimi',
    shortDescription: 'Doğal ön çizgi ve yoğunluk için doğrudan implantasyon tekniği.',
    description:
      'DHI tekniği ile greftler kontrollü açı ve yön planlamasıyla uygulanır. Doğal görünüm, sıkı takip ve kişiselleştirilmiş operasyon planı öne çıkar.',
    image: '/esterbo/photos/service-dhi.jpg',
    gallery: ['/esterbo/photos/result-before-1.jpg', '/esterbo/photos/result-after-1.jpg'],
    video: {
      title: 'DHI Saç Ekimi Video',
      description: 'DHI saç ekimi planlama ve operasyon akışı',
      poster: '/esterbo/photos/service-dhi.jpg',
      embedUrl: 'https://www.youtube.com/embed/4fEczeAq_YA',
    },
    estimatedDuration: '6-8 saat',
    resultTimeline: 'İlk görünür sonuç 3-4 ay, nihai görünüm 10-12 ay',
    highlights: ['Doğal saç çizgisi', 'Yüksek yoğunluk planı', 'Operasyon sonrası takip'],
  },
  {
    id: '2',
    slug: 'sakal-ekimi',
    category: 'beard',
    name: 'Sakal Ekimi',
    shortDescription: 'Yüz oranına uyumlu sakal hattı ve yoğunluk tasarımı.',
    description:
      'Sakal bölgesine uygun açı ve yön planlamasıyla eksik alanlar güçlendirilir. Doğal geçişler ve yüz simetrisine uyum önceliklendirilir.',
    image: '/esterbo/photos/service-beard.jpg',
    gallery: ['/esterbo/photos/result-before-2.jpg', '/esterbo/photos/result-after-2.jpg'],
    video: {
      title: 'Sakal Ekimi Video',
      description: 'Sakal ekimi uygulama adımları ve iyileşme süreci',
      poster: '/esterbo/photos/service-beard.jpg',
      embedUrl: 'https://www.youtube.com/embed/h8bS9eA4Xzk',
    },
    estimatedDuration: '4-6 saat',
    resultTimeline: 'İlk çıkış 2-3 ay, sonuçların oturması 8-10 ay',
    highlights: ['Doğal sakal çizgisi', 'Bölgesel yoğunluk planı', 'Düzenli kontrol desteği'],
  },
  {
    id: '3',
    slug: 'kas-ekimi',
    category: 'eyebrow',
    name: 'Kaş Ekimi',
    shortDescription: 'Kaş formuna uyumlu doğal açı ve yön ile restorasyon.',
    description:
      'Kaş hattı, yüz ifadesi ve simetriye göre planlanır. Doğal kıllanma yönü korunarak dengeli bir görünüm hedeflenir.',
    image: '/esterbo/photos/service-eyebrow.jpg',
    gallery: ['/esterbo/photos/result-before-3.jpg', '/esterbo/photos/result-after-3.jpg'],
    video: {
      title: 'Kaş Ekimi Video',
      description: 'Kaş ekimi tasarım, uygulama ve takip özeti',
      poster: '/esterbo/photos/service-eyebrow.jpg',
      embedUrl: 'https://www.youtube.com/embed/BgtD9OtrRqw',
    },
    estimatedDuration: '3-5 saat',
    resultTimeline: 'İlk görünüm 3 ay, sonuçların belirginleşmesi 8-10 ay',
    highlights: ['Doğal kaş yönü', 'Yüz oranına uyum', 'İyileşme süreci takibi'],
  },
  {
    id: '4',
    slug: 'estetik-ve-saglik-turizmi-planlama',
    category: 'aesthetic',
    name: 'Estetik Uygulamalar & Sağlık Turizmi Planlama',
    shortDescription: 'İstanbul’da klinik, transfer ve konaklama koordinasyonu.',
    description:
      'İşlem öncesi planlama, transfer-konaklama organizasyonu ve operasyon sonrası takip akışı tek merkezden koordine edilir.',
    image: '/esterbo/photos/service-aesthetic.jpg',
    gallery: ['/esterbo/photos/contact-visual.jpg', '/esterbo/photos/video-process.jpg'],
    video: {
      title: 'Sağlık Turizmi Planlama Video',
      description: 'Transfer, konaklama ve klinik koordinasyon süreci',
      poster: '/esterbo/photos/service-aesthetic.jpg',
      embedUrl: 'https://www.youtube.com/embed/xfiKlBD5gaU',
    },
    estimatedDuration: 'Kişiye özel plan',
    resultTimeline: 'Talebe göre çoklu adım ve zaman planlaması',
    highlights: ['Ulaşım ve konaklama desteği', 'Klinik randevu koordinasyonu', 'Türkçe/İngilizce iletişim'],
  },
]
