import Image from 'next/image'
import { useLocale } from '@/components/providers/LocaleProvider'
import { Accordion } from '@/components/ui/Accordion'
import { Card } from '@/components/ui/Card'

export function FAQSection() {
  const { content, locale } = useLocale()
  const visualTitle = locale === 'tr' ? 'Süreç Boyunca Destek' : 'Support Through the Process'
  const visualSubtitle = locale === 'tr' ? 'Sorularınıza hızlı ve net yanıt' : 'Fast and clear answers to your questions'

  return (
    <section className="section-space" id="sss">
      <div className="container space-y-8">
        <div className="max-w-3xl space-y-2 text-center">
          <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">{content.faq.title}</h2>
          <p className="text-slate-600">{content.faq.subtitle}</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.05fr,0.95fr]">
          <Accordion
            items={content.faq.items.map((item, index) => ({
              id: `faq-${index + 1}`,
              title: item.question,
              content: item.answer,
            }))}
          />

          <Card className="overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src="/esterbo/photos/faq-visual.jpg"
                alt="Consultation support"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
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
