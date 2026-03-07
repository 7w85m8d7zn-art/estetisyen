'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { useLocale } from '@/components/providers/LocaleProvider'
import { Card } from '@/components/ui/Card'
import { Tabs } from '@/components/ui/Tabs'

type ResultCategory = 'all' | 'line' | 'density'

interface ResultCard {
  id: string
  category: ResultCategory
  title: string
  description: string
  beforeImage: string
  afterImage: string
}

export function ResultsSection() {
  const { content, locale } = useLocale()
  const [activeTab, setActiveTab] = useState<ResultCategory>('all')

  const cards: ResultCard[] = useMemo(
    () => [
      ...content.results.items.map((item, index) => ({
        id: `${item.title}-a-${index}`,
        category: (index % 2 === 0 ? 'line' : 'density') as ResultCategory,
        title: item.title,
        description: item.description,
        beforeImage: item.beforeImage,
        afterImage: item.afterImage,
      })),
      ...content.results.items.map((item, index) => ({
        id: `${item.title}-b-${index}`,
        category: (index % 2 === 0 ? 'density' : 'line') as ResultCategory,
        title: item.title,
        description: item.description,
        beforeImage: item.beforeImage,
        afterImage: item.afterImage,
      })),
    ],
    [content.results.items]
  )

  const filteredCards = cards.filter((card) => activeTab === 'all' || card.category === activeTab)

  return (
    <section className="section-space" id="sonuclar">
      <div className="container space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">{content.results.title}</h2>
            <p className="text-slate-600">{content.results.subtitle}</p>
          </div>
          <Tabs
            activeTab={activeTab}
            onChange={(id) => setActiveTab(id as ResultCategory)}
            tabs={[
              { id: 'all', label: locale === 'tr' ? 'Tümü' : 'All' },
              { id: 'line', label: locale === 'tr' ? 'Saç Çizgisi' : 'Hairline' },
              { id: 'density', label: locale === 'tr' ? 'Yoğunluk' : 'Density' },
            ]}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredCards.map((card) => (
            <Card key={card.id} className="overflow-hidden">
              <div className="grid grid-cols-2">
                <div className="relative aspect-square border-r border-slate-200">
                  <Image src={card.beforeImage} alt={`${card.title} before`} fill className="object-cover" sizes="(max-width: 1200px) 50vw, 280px" />
                  <span className="absolute left-2 top-2 rounded-full bg-slate-900/75 px-2 py-0.5 text-[10px] font-semibold text-white">{content.results.beforeLabel}</span>
                </div>
                <div className="relative aspect-square">
                  <Image src={card.afterImage} alt={`${card.title} after`} fill className="object-cover" sizes="(max-width: 1200px) 50vw, 280px" />
                  <span className="absolute left-2 top-2 rounded-full bg-accent-700/85 px-2 py-0.5 text-[10px] font-semibold text-white">{content.results.afterLabel}</span>
                </div>
              </div>
              <div className="px-4 py-3">
                <p className="text-sm font-semibold text-slate-900">{card.title}</p>
                <p className="mt-1 text-xs text-slate-600">{card.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
