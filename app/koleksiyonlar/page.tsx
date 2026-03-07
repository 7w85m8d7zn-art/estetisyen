'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { SeoSync } from '@/components/providers/SeoSync'
import { useLocale } from '@/components/providers/LocaleProvider'
import { ContactBandSection } from '@/components/sections/Contact'
import { Card } from '@/components/ui/Card'
import { Tabs } from '@/components/ui/Tabs'
import { products } from '@/data/products'

type ProductCategory = 'all' | 'dhi' | 'beard' | 'eyebrow' | 'aesthetic'

export default function KoleksiyonPage() {
  const { locale, content } = useLocale()
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all')

  const categoryLabels: Record<ProductCategory, string> = {
    all: locale === 'tr' ? 'Tümü' : 'All',
    dhi: 'DHI',
    beard: locale === 'tr' ? 'Sakal' : 'Beard',
    eyebrow: locale === 'tr' ? 'Kaş' : 'Eyebrow',
    aesthetic: locale === 'tr' ? 'Planlama' : 'Planning',
  }

  const filteredProducts = useMemo(
    () => products.filter((product) => activeCategory === 'all' || product.category === activeCategory),
    [activeCategory]
  )

  return (
    <>
      <SeoSync page="collections" />
      <Header />
      <main className="pt-28">
        <section className="section-space pb-10">
          <div className="container space-y-8">
            <Card className="overflow-hidden">
              <div className="grid lg:grid-cols-[1.1fr,0.9fr]">
                <div className="space-y-3 p-6 md:p-8 lg:p-10">
                  <h1 className="text-3xl font-semibold text-slate-900 md:text-5xl">{content.collectionsPage.title}</h1>
                  <p className="max-w-xl text-slate-600">{content.collectionsPage.subtitle}</p>
                  <p className="text-sm font-medium text-accent-700">DHI • Beard • Eyebrow • Medical Tourism</p>
                </div>
                <div className="relative min-h-[220px] border-t border-slate-200 lg:border-l lg:border-t-0">
                  <Image
                    src="/esterbo/photos/service-dhi.jpg"
                    alt="DHI hair transplant"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                </div>
              </div>
            </Card>

            <Tabs
              activeTab={activeCategory}
              onChange={(tab) => setActiveCategory(tab as ProductCategory)}
              tabs={Object.entries(categoryLabels).map(([id, label]) => ({ id, label }))}
            />

            <div className="grid gap-5 md:grid-cols-2">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden">
                  <div className="grid gap-4 p-4 sm:grid-cols-[220px,1fr] sm:gap-5 sm:p-5">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:aspect-auto sm:h-full">
                      <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 240px" />
                    </div>
                    <div className="flex flex-col justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-semibold text-slate-900">{product.name}</h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.shortDescription}</p>
                        <p className="mt-3 text-xs font-medium uppercase tracking-[0.1em] text-slate-500">{product.estimatedDuration}</p>
                      </div>
                      <Link href={`/urun/${product.slug}`} className="text-sm font-semibold text-accent-700 hover:text-accent-800">
                        {content.common.detail} →
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <ContactBandSection />
      </main>
      <Footer />
    </>
  )
}
