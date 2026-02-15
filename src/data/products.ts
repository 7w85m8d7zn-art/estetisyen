export interface Product {
  id: string
  slug: string
  name: string
  category: 'cilt' | 'epilasyon' | 'kas-kirpik' | 'kalici-makyaj' | 'el-ayak'
  priceFrom: number
  images: string[]
  colors: string[]
  sizes: string[]
  tags: string[]
  description: string
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'cilt-bakimi-derin-temizlik',
    name: 'Cilt Bakımı (Derin Temizlik)',
    category: 'cilt',
    priceFrom: 900,
    images: [
      'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=1200&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b3?w=1200&auto=format&fit=crop&q=60',
    ],
    colors: ['Kuru', 'Yağlı', 'Karma', 'Hassas'],
    sizes: ['Standart'],
    tags: ['Cilt', 'Bakım'],
    description:
      'Cilt analizi ile başlayan, derin temizlik + peeling + nem adımlarından oluşan profesyonel bakım. Daha canlı ve pürüzsüz bir görünüm hedeflenir.',
  },
  {
    id: '2',
    slug: 'hydrafacial-bakim',
    name: 'Hydrafacial Bakım',
    category: 'cilt',
    priceFrom: 1800,
    images: [
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1612810436541-336d2e8f2db0?w=1200&auto=format&fit=crop&q=60',
    ],
    colors: ['Işıltı', 'Nem', 'Arındırma'],
    sizes: ['Standart'],
    tags: ['Hydrafacial', 'Glow'],
    description:
      'Arındırma + serum + yoğun nem desteğiyle daha parlak ve dengeli bir cilt görünümü için çok adımlı bakım.',
  },
  {
    id: '3',
    slug: 'lazer-epilasyon',
    name: 'Lazer Epilasyon',
    category: 'epilasyon',
    priceFrom: 750,
    images: [
      'https://images.unsplash.com/photo-1580974928064-f0aeef70895a?w=1200&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=1200&auto=format&fit=crop&q=60',
    ],
    colors: ['Bacak', 'Kol', 'Bikini', 'Yüz'],
    sizes: ['Bölge Bazlı'],
    tags: ['Epilasyon', 'Lazer'],
    description:
      'Cilt tipinize uygun seans planlaması ile güvenli ve konforlu lazer epilasyon uygulaması. Bölge ve seans planı danışmanlıkla belirlenir.',
  },
  {
    id: '4',
    slug: 'kas-sekillendirme-laminasyon',
    name: 'Kaş Şekillendirme & Laminasyon',
    category: 'kas-kirpik',
    priceFrom: 600,
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200&auto=format&fit=crop&q=60',
    ],
    colors: ['Doğal', 'Belirgin'],
    sizes: ['Standart'],
    tags: ['Kaş', 'Laminasyon'],
    description:
      'Yüz oranlarınıza göre kaş tasarımı, şekillendirme ve isteğe bağlı laminasyon uygulaması ile daha düzenli bir görünüm.',
  },
  {
    id: '5',
    slug: 'kirpik-lifting',
    name: 'Kirpik Lifting',
    category: 'kas-kirpik',
    priceFrom: 650,
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1200&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&auto=format&fit=crop&q=60',
    ],
    colors: ['Doğal', 'Yoğun'],
    sizes: ['Standart'],
    tags: ['Kirpik', 'Lifting'],
    description:
      'Kirpiklerinizi tek tek kıvırarak daha uzun ve belirgin görünüm sağlayan lifting uygulaması. Maskara etkisi daha net görünür.',
  },
  {
    id: '6',
    slug: 'kalici-makyaj-microblading',
    name: 'Kalıcı Makyaj (Microblading)',
    category: 'kalici-makyaj',
    priceFrom: 2500,
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=1200&auto=format&fit=crop&q=60',
    ],
    colors: ['Doğal Ton', 'Koyu Ton'],
    sizes: ['Standart'],
    tags: ['Microblading', 'Kalıcı'],
    description:
      'Kaş formunuza uygun, doğal kıl tekniği görünümünde microblading uygulaması. Renk ve form ön çizim ile birlikte belirlenir.',
  },
  {
    id: '7',
    slug: 'manikur-pedikur',
    name: 'Manikür & Pedikür',
    category: 'el-ayak',
    priceFrom: 500,
    images: [
      'https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=1200&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=1200&auto=format&fit=crop&q=60',
    ],
    colors: ['Klasik', 'Jel'],
    sizes: ['El', 'Ayak', 'El+Ayak'],
    tags: ['Nail', 'Bakım'],
    description:
      'Hijyen odaklı uygulama ile el ve ayak bakımı. İsteğe bağlı jel / kalıcı oje seçenekleri ile tamamlanır.',
  },
]
