'use client'

import Image from 'next/image'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { SeoSync } from '@/components/providers/SeoSync'
import { useLocale } from '@/components/providers/LocaleProvider'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { createWhatsappLink, defaultEmail, defaultPhone, instagramProfileUrl } from '@/lib/contact'

export default function ContactPage() {
  const { content } = useLocale()

  const whatsappLink = createWhatsappLink('Merhaba, ücretsiz analiz için fotoğraf göndermek istiyorum.')

  return (
    <>
      <SeoSync page="contact" />
      <Header />
      <main className="pt-28">
        <section className="section-space pb-10">
          <div className="container space-y-8">
            <Card className="overflow-hidden">
              <div className="grid lg:grid-cols-[1.1fr,0.9fr]">
                <div className="space-y-3 p-6 md:p-8 lg:p-10">
                  <h1 className="text-3xl font-semibold text-slate-900 md:text-5xl">{content.contactPage.title}</h1>
                  <p className="max-w-xl text-slate-600">{content.contactPage.subtitle}</p>
                  <Button href={whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-2 w-fit">
                    {content.contactBand.whatsapp}
                  </Button>
                </div>
                <div className="relative min-h-[220px] border-t border-slate-200 lg:border-l lg:border-t-0">
                  <Image
                    src="/esterbo/photos/contact-visual.jpg"
                    alt="Contact and consultation"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                </div>
              </div>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="p-5 md:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{content.contactPage.whatsappLabel}</p>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-3 block text-base font-semibold text-accent-700 hover:text-accent-800">
                  {defaultPhone}
                </a>
              </Card>
              <Card className="p-5 md:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{content.contactPage.phoneLabel}</p>
                <a href={`tel:${defaultPhone}`} className="mt-3 block text-base font-semibold text-slate-700 hover:text-accent-700">
                  {defaultPhone}
                </a>
              </Card>
              <Card className="p-5 md:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{content.contactPage.emailLabel}</p>
                <a href={`mailto:${defaultEmail}`} className="mt-3 block text-base font-semibold text-slate-700 hover:text-accent-700">
                  {defaultEmail}
                </a>
              </Card>
              <Card className="p-5 md:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{content.contactPage.locationLabel}</p>
                <p className="mt-3 text-base font-semibold text-slate-700">{content.common.istanbul}</p>
              </Card>
            </div>

            <Card className="p-6 md:p-8">
              <div className="grid gap-6 md:grid-cols-[1fr,auto] md:items-center">
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold text-slate-900">{content.contactPage.cardTitle}</h2>
                  <p className="text-sm text-slate-600">{content.contactBand.subtitle}</p>
                </div>
                <div className="flex flex-col gap-3 md:items-end">
                  <Button href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    {content.contactBand.whatsapp}
                  </Button>
                  <a href={instagramProfileUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-accent-700 hover:text-accent-800">
                    {content.contactBand.dm}
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
