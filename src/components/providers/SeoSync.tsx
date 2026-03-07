'use client'

import { useEffect } from 'react'
import { useLocale } from '@/components/providers/LocaleProvider'

type SeoKey = 'home' | 'collections' | 'about' | 'contact' | 'product' | 'notFound'

interface SeoSyncProps {
  page: SeoKey
}

export function SeoSync({ page }: SeoSyncProps) {
  const { content } = useLocale()
  const seo = content.seo[page]

  useEffect(() => {
    document.title = seo.title

    const existingDescription = document.querySelector('meta[name="description"]')
    if (existingDescription) {
      existingDescription.setAttribute('content', seo.description)
      return
    }

    const meta = document.createElement('meta')
    meta.name = 'description'
    meta.content = seo.description
    document.head.appendChild(meta)
  }, [seo.description, seo.title])

  return null
}
