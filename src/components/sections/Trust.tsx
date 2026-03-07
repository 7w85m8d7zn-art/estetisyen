import Image from 'next/image'
import { useLocale } from '@/components/providers/LocaleProvider'
import { Card } from '@/components/ui/Card'

export function TrustSection() {
  const { content, locale } = useLocale()
  const visualTitle = locale === 'tr' ? 'Uzman Ekip & Güvenli Süreç' : 'Expert Team & Safe Process'
  const visualSubtitle =
    locale === 'tr' ? 'Her adımda net bilgilendirme ve takip' : 'Clear information and follow-up at every step'

  return (
    <section className="section-space" id="guven">
      <div className="container space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">{content.trust.title}</h2>
          <p className="text-slate-600">{content.trust.subtitle}</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.95fr,1.05fr]">
          <Card className="overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src="/esterbo/photos/trust-team.jpg"
                alt="Medical team consultation"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/60 to-transparent p-4 text-white">
                <p className="text-sm font-semibold">{visualTitle}</p>
                <p className="text-xs text-slate-100">{visualSubtitle}</p>
              </div>
            </div>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            {content.trust.items.map((item) => (
              <Card key={item.title} className="p-5 md:p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-50 text-sm font-semibold text-accent-700">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
