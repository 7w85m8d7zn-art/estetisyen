import Image from 'next/image'
import { useLocale } from '@/components/providers/LocaleProvider'
import { Card } from '@/components/ui/Card'

export function TimelineSection() {
  const { content, locale } = useLocale()
  const visualTitle = locale === 'tr' ? 'Planlama ve Koordinasyon' : 'Planning and Coordination'
  const visualSubtitle =
    locale === 'tr' ? 'İstanbul transfer, konaklama ve klinik akışı' : 'Istanbul transfer, stay, and clinic flow'

  return (
    <section className="section-space" id="surec">
      <div className="container space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">{content.timeline.title}</h2>
          <p className="text-slate-600">{content.timeline.subtitle}</p>
        </div>

        <div className="grid gap-5 xl:grid-cols-[1.15fr,0.85fr]">
          <ol className="space-y-3">
            {content.timeline.items.map((item, index) => (
              <li key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-accent-50 text-xs font-semibold text-accent-700">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 md:text-base">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <Card className="overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src="/esterbo/photos/service-aesthetic.jpg"
                alt="Planning and coordination"
                fill
                className="object-cover"
                sizes="(max-width: 1280px) 100vw, 35vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/55 to-transparent p-4 text-white">
                <p className="text-sm font-semibold">{visualTitle}</p>
                <p className="text-xs text-slate-100">{visualSubtitle}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
