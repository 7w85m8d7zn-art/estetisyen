'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface FAQItem {
  id: number
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    id: 1,
    question: 'Randevu almak zorunlu mu?',
    answer:
      'Yoğunluğa göre değişebilir. En iyi deneyim için randevu öneririz. WhatsApp üzerinden hızlıca saat ayarlayabilir veya bizi arayabilirsiniz.'
  },
  {
    id: 2,
    question: 'Cilt bakımı ne kadar sürer?',
    answer:
      'Cilt tipinize ve uygulanacak protokole göre değişir. Ortalama 45-75 dakika arası sürer. İlk ziyarette cilt analizi yapıp size uygun planı belirliyoruz.'
  },
  {
    id: 3,
    question: 'Lazer epilasyon kaç seans sürer?',
    answer:
      'Seans sayısı bölgeye, kıl yapısına ve cilt tipine göre değişir. Genellikle 6-10 seans arası planlanır. Ücretsiz ön değerlendirme ile size özel seans planı oluşturuyoruz.'
  },
  {
    id: 4,
    question: 'Kaş laminasyon / kirpik lifting kalıcılığı ne kadar?',
    answer:
      'Kalıcılık kişisel bakım rutininize göre değişir. Ortalama 4-6 hafta arası etkisini korur. Uygulama sonrası bakım önerilerini sizinle paylaşıyoruz.'
  },
  {
    id: 5,
    question: 'Kalıcı makyaj (microblading) işlemi acıtır mı?',
    answer:
      'İşlem sırasında konforu artırmak için lokal anestezik ürünler kullanılır. Hassasiyet kişiden kişiye değişir. Ön çizim ve onay sonrası uygulamaya geçiyoruz.'
  },
  {
    id: 6,
    question: 'Ödeme seçenekleri nelerdir?',
    answer:
      'Nakit, kredi/banka kartı ve banka transferi ile ödeme yapabilirsiniz. Paket hizmetlerde dönemsel kampanyalarımız olabiliyor; güncel fiyat ve kampanyalar için bize ulaşın.'
  }
]

export function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null)

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-serif font-bold mb-6">Sık Sorulan Sorular</h2>
          <p className="text-gray-600 text-lg">
            Estetik ve güzellik hizmetlerimiz hakkında merak edilen soruların cevaplarını burada bulabilirsiniz.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-white rounded-lg overflow-hidden border border-gray-200"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                <motion.svg
                  animate={{ rotate: openId === faq.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-5 h-5 text-rose flex-shrink-0 ml-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </motion.svg>
              </button>

              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-gray-200"
                  >
                    <div className="px-6 py-4 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
