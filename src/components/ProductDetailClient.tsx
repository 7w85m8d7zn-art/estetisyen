'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Product, products } from '@/data/products'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { SeoSync } from '@/components/providers/SeoSync'
import { useLocale } from '@/components/providers/LocaleProvider'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { createWhatsappLink } from '@/lib/contact'

interface ProductDetailClientProps {
  product: Product
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { content, locale } = useLocale()
  const [activeImage, setActiveImage] = useState(product.image)

  const relatedProducts = useMemo(
    () => products.filter((item) => item.slug !== product.slug).slice(0, 3),
    [product.slug]
  )

  const whatsappLink = createWhatsappLink(`Merhaba, ${product.name} hizmeti hakkında detaylı bilgi almak istiyorum.`)
  const productVideoHeading = locale === 'tr' ? 'Hizmete Özel Video' : 'Service-Specific Video'

  return (
    <>
      <SeoSync page="product" />
      <Header />
      <main className="pt-28">
        <section className="section-space pt-12 pb-10">
          <div className="container grid gap-8 lg:grid-cols-[1fr,1fr]">
            <Card className="overflow-hidden">
              <div className="relative aspect-[4/3] border-b border-slate-200 bg-slate-100">
                <Image src={activeImage} alt={product.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div className="grid grid-cols-3 gap-2 p-3">
                {[product.image, ...product.gallery].slice(0, 3).map((image) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveImage(image)}
                    className="relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200"
                  >
                    <Image src={image} alt={`${product.name} thumbnail`} fill className="object-cover" sizes="160px" />
                  </button>
                ))}
              </div>
            </Card>

            <div className="space-y-6">
              <Badge>{product.name}</Badge>
              <h1 className="text-3xl font-semibold leading-tight text-slate-900 md:text-4xl">{product.shortDescription}</h1>
              <p className="text-slate-600 leading-relaxed">{product.description}</p>

              <div className="grid gap-4 md:grid-cols-2">
                <Card className="space-y-3 p-5">
                  <h2 className="text-lg font-semibold text-slate-900">{content.productPage.overviewTitle}</h2>
                  <p className="text-sm text-slate-600">{product.estimatedDuration}</p>
                  <p className="text-sm text-slate-600">{product.resultTimeline}</p>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {product.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-0.5 text-accent-700">●</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card className="space-y-3 p-5">
                  <h3 className="text-lg font-semibold text-slate-900">{content.productPage.processTitle}</h3>
                  <ol className="space-y-2 text-sm text-slate-600">
                    {content.productPage.processItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </Card>
              </div>

              <Card className="space-y-3 p-5">
                <h3 className="text-lg font-semibold text-slate-900">{content.productPage.followupTitle}</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  {content.productPage.followupItems.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 text-accent-700">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="space-y-3 overflow-hidden p-5">
                <h3 className="text-lg font-semibold text-slate-900">{productVideoHeading}</h3>
                <p className="text-sm text-slate-600">{product.video.description}</p>
                <div className="relative aspect-video overflow-hidden rounded-xl border border-slate-200">
                  <Image
                    src={product.video.poster}
                    alt={product.video.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <a
                  href={product.video.embedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-semibold text-accent-700 hover:text-accent-800"
                >
                  {product.video.title} →
                </a>
              </Card>

              <Button href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full md:w-auto">
                {content.common.freeAnalysis}
              </Button>
            </div>
          </div>
        </section>

        <section className="section-space pt-6">
          <div className="container space-y-6">
            <h2 className="text-2xl font-semibold text-slate-900">{content.productPage.relatedTitle}</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {relatedProducts.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <div className="relative aspect-[4/3] border-b border-slate-200">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div className="space-y-2 p-4 md:p-5">
                    <h3 className="text-base font-semibold text-slate-900">{item.name}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{item.shortDescription}</p>
                    <Link href={`/urun/${item.slug}`} className="text-sm font-semibold text-accent-700 hover:text-accent-800">
                      {content.common.detail} →
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
