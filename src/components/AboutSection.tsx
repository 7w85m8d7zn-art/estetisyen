'use client'

import { motion } from 'framer-motion'

export function AboutSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-serif font-bold mb-6">Hakkımızda</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Dijital Showroom, estetik ve güzellik hizmetlerinde yüksek kalite ve modern bakımın adresidir.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="https://images.unsplash.com/photo-1740350631565-6a5081a2f841?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZXN0aGV0aWNpYW58ZW58MHx8MHx8fDI%3D"
              alt="Güzellik Merkezimizi Ziyaret Edin"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-gray-600 leading-relaxed text-lg">
              2010 yılında kurulan Dijital Showroom, cilt bakımı, lazer epilasyon, kaş-kirpik ve kalıcı makyaj uygulamalarında bölgenin en sevilen güzellik merkezlerinden biridir.
            </p>
            
            <p className="text-gray-600 leading-relaxed text-lg">
              Uzman ekibimiz; cilt analizi, kişiye özel bakım planları ve hijyen odaklı yaklaşımıyla her danışana ihtiyaçlarına uygun çözümler sunar. Kaliteli ürünler ve güvenli uygulama standartları, Dijital Showroom'un imza hizmet anlayışını oluşturur.
            </p>

            <div className="space-y-4 pt-6">
              <div className="flex items-start gap-4">
                <span className="text-[#2C3E50] text-2xl">✓</span>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Uzman Cilt Bakımı</h4>
                  <p className="text-gray-600">Cilt tipinize uygun analiz ve profesyonel bakım protokolleri</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-[#2C3E50] text-2xl">✓</span>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Lazer Epilasyon</h4>
                  <p className="text-gray-600">Bölge ve cilt tipinize uygun seans planı ile güvenli uygulama</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-[#2C3E50] text-2xl">✓</span>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Kaş & Kirpik Uygulamaları</h4>
                  <p className="text-gray-600">Laminasyon, lifting ve tasarım uygulamalarıyla daha belirgin görünüm</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
