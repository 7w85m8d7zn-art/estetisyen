'use client'

import Image from 'next/image'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { SeoSync } from '@/components/providers/SeoSync'
import { useLocale } from '@/components/providers/LocaleProvider'
import { TrustSection } from '@/components/sections/Trust'
import { TimelineSection } from '@/components/sections/Timeline'
import { ContactBandSection } from '@/components/sections/Contact'
import { Card } from '@/components/ui/Card'

export default function AboutPage() {
  const { content } = useLocale()

  return (
    <>
      <SeoSync page="about" />
      <Header />
      <main className="pt-28">
        <section className="section-space pb-10">
          <div className="container grid gap-8 lg:grid-cols-[1fr,1fr] lg:gap-10">
            <div className="space-y-4 lg:pr-4">
              <h1 className="text-3xl font-semibold text-slate-900 md:text-5xl">{content.aboutPage.title}</h1>
              <p className="text-slate-600 leading-relaxed">{content.aboutPage.subtitle}</p>
              <p className="text-sm leading-relaxed text-slate-600">{content.aboutPage.bodyOne}</p>
              <p className="text-sm leading-relaxed text-slate-600">{content.aboutPage.bodyTwo}</p>
            </div>

            <Card className="overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/esterbo/photos/hero-clinic.jpg"
                  alt="Esterbo clinic"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Card>
          </div>
        </section>

        <TimelineSection />
        <TrustSection />
        <ContactBandSection />
      </main>
      <Footer />
    </>
  )
}
