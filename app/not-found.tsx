'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { SeoSync } from '@/components/providers/SeoSync'
import { useLocale } from '@/components/providers/LocaleProvider'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  const { content } = useLocale()

  return (
    <>
      <SeoSync page="notFound" />
      <Header />
      <main className="pt-28">
        <section className="section-space">
          <div className="container text-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-accent-700">404</p>
            <h1 className="mt-2 text-4xl font-semibold text-slate-900">{content.notFound.title}</h1>
            <p className="mx-auto mt-3 max-w-xl text-slate-600">{content.notFound.description}</p>
            <div className="mt-8 flex justify-center">
              <Button href="/">{content.notFound.action}</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
