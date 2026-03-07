import Image from 'next/image'
import { useLocale } from '@/components/providers/LocaleProvider'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { createWhatsappLink, instagramProfileUrl } from '@/lib/contact'

export function ContactBandSection() {
  const { content } = useLocale()
  const whatsappLink = createWhatsappLink('Merhaba, ücretsiz analiz için fotoğraflarımı paylaşmak istiyorum.')

  return (
    <section className="section-space pt-10" id="iletisim-bandi">
      <div className="container">
        <Card className="overflow-hidden border-accent-100 bg-[linear-gradient(120deg,#ffffff,#f2fbfc)]">
          <div className="grid md:grid-cols-[1.1fr,0.9fr]">
            <div className="space-y-4 p-7 md:p-10">
              <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">{content.contactBand.title}</h2>
              <p className="text-slate-600">{content.contactBand.subtitle}</p>
              <p className="text-sm font-medium text-slate-700">{content.contactBand.location}</p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  {content.contactBand.whatsapp}
                </Button>
                <a
                  href={instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-accent-700 hover:text-accent-800"
                >
                  {content.contactBand.dm}
                </a>
              </div>
            </div>

            <div className="relative min-h-[240px] border-t border-accent-100 md:border-l md:border-t-0">
              <Image
                src="/esterbo/photos/contact-visual.jpg"
                alt="Contact esterbo"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
