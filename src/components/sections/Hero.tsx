import Image from 'next/image'
import { useLocale } from '@/components/providers/LocaleProvider'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { createWhatsappLink } from '@/lib/contact'

export function HeroSection() {
  const { content, locale } = useLocale()
  const previewItems = content.results.items.slice(0, 2)
  const whatsappLink = createWhatsappLink('Merhaba, ücretsiz analiz için fotoğraf paylaşmak istiyorum.')
  const heroVisualTitle = locale === 'tr' ? 'DHI SAÇ EKİMİ' : 'DHI HAIR TRANSPLANT'
  const heroVisualSubtitle =
    locale === 'tr'
      ? 'Kişiye özel planlama ve medikal koordinasyon'
      : 'Personalized planning and medical coordination'

  return (
    <section className="section-space pt-32 md:pt-36" id="hero">
      <div className="container grid gap-8 lg:grid-cols-[1fr,1fr] lg:gap-10">
        <div className="space-y-6 lg:pr-6">
          <Badge>{content.hero.eyebrow}</Badge>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
            {content.hero.title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">{content.hero.subtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Button href={whatsappLink} target="_blank" rel="noopener noreferrer">
              {content.common.whatsappWrite}
            </Button>
            <Button href="/#sonuclar" variant="secondary">
              {content.common.viewResults}
            </Button>
          </div>
          <p className="text-xs font-semibold tracking-[0.18em] text-accent-700">{content.brandTagline}</p>
        </div>

        <div className="space-y-4">
          <Card className="overflow-hidden">
            <div className="relative aspect-[5/4]">
              <Image
                src="/esterbo/photos/hero-clinic.jpg"
                alt="Esterbo clinic consultation"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/55 to-transparent p-4 text-white">
                <p className="text-sm font-semibold">{heroVisualTitle}</p>
                <p className="text-xs text-slate-100">{heroVisualSubtitle}</p>
              </div>
            </div>
          </Card>

          <div className="grid gap-3 sm:grid-cols-2">
            {previewItems.map((item) => (
              <Card key={item.title} className="overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="relative aspect-square border-r border-slate-200">
                    <Image
                      src={item.beforeImage}
                      alt={`${item.title} before`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, 220px"
                    />
                    <span className="absolute left-2 top-2 rounded-full bg-slate-900/70 px-2 py-0.5 text-[10px] font-semibold text-white">
                      {content.results.beforeLabel}
                    </span>
                  </div>
                  <div className="relative aspect-square">
                    <Image
                      src={item.afterImage}
                      alt={`${item.title} after`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, 220px"
                    />
                    <span className="absolute left-2 top-2 rounded-full bg-accent-700/85 px-2 py-0.5 text-[10px] font-semibold text-white">
                      {content.results.afterLabel}
                    </span>
                  </div>
                </div>
                <div className="px-3 py-2">
                  <p className="text-xs font-semibold text-slate-900">{item.title}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
