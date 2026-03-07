'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLocale } from '@/components/providers/LocaleProvider'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'

export function VideosSection() {
  const { content } = useLocale()
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null)

  const activeVideo = activeVideoIndex !== null ? content.videos.items[activeVideoIndex] : null

  return (
    <section className="section-space" id="videolar">
      <div className="container space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">{content.videos.title}</h2>
          <p className="text-slate-600">{content.videos.subtitle}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {content.videos.items.map((video, index) => (
            <Card key={video.title} className="overflow-hidden">
              <div className="relative aspect-video border-b border-slate-200">
                <Image src={video.poster} alt={video.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="space-y-3 p-5">
                <h3 className="text-base font-semibold text-slate-900">{video.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{video.description}</p>
                <Button variant="secondary" onClick={() => setActiveVideoIndex(index)} className="w-full">
                  {content.videos.modalLabel}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideoIndex(null)}
        title={activeVideo?.title || ''}
      >
        {activeVideo && (
          <div className="relative aspect-video overflow-hidden rounded-xl">
            <iframe
              src={activeVideo.embedUrl}
              title={activeVideo.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </Modal>
    </section>
  )
}
