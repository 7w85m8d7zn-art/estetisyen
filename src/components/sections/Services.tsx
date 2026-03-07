import Image from 'next/image'
import Link from 'next/link'
import { useLocale } from '@/components/providers/LocaleProvider'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export function ServicesSection() {
  const { content } = useLocale()

  return (
    <section className="section-space" id="dhi">
      <div className="container space-y-8">
        <div className="max-w-2xl space-y-2">
          <Badge>{content.common.freeAnalysis}</Badge>
          <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">{content.services.title}</h2>
          <p className="text-slate-600">{content.services.subtitle}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {content.services.items.map((service) => (
            <Card key={service.slug} className="overflow-hidden">
              <div className="grid gap-4 p-4 sm:grid-cols-[210px,1fr] sm:gap-5 sm:p-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 sm:aspect-auto sm:h-full">
                  <Image src={service.image} alt={service.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 200px" />
                </div>
                <div className="flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                  </div>
                  <Link href={`/urun/${service.slug}`} className="text-sm font-semibold text-accent-700 hover:text-accent-800">
                    {content.common.detail} →
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
