'use client'

import { useState } from 'react'
import Link from 'next/link'
import clsx from 'clsx'
import { useLocale } from '@/components/providers/LocaleProvider'
import { Button } from '@/components/ui/Button'
import { createWhatsappLink } from '@/lib/contact'

export function Header() {
  const { locale, setLocale, content } = useLocale()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const whatsappLink = createWhatsappLink('Merhaba, ücretsiz analiz için bilgi almak istiyorum.')

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="container flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent-600 text-sm font-semibold text-white">e</span>
          <div>
            <p className="text-lg font-semibold leading-none text-slate-900">esterbo</p>
            <p className="text-[11px] font-medium text-slate-500">DHI & Medical Tourism</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {content.nav.links.map((item) => (
            <Link key={item.href + item.label} href={item.href} className="text-sm font-medium text-slate-700 hover:text-accent-700">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="inline-flex rounded-full border border-slate-200 p-1">
            <button
              type="button"
              onClick={() => setLocale('tr')}
              className={clsx(
                'rounded-full px-3 py-1 text-xs font-semibold transition-colors',
                locale === 'tr' ? 'bg-accent-600 text-white' : 'text-slate-600'
              )}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={clsx(
                'rounded-full px-3 py-1 text-xs font-semibold transition-colors',
                locale === 'en' ? 'bg-accent-600 text-white' : 'text-slate-600'
              )}
            >
              EN
            </button>
          </div>
          <Button href={whatsappLink} target="_blank" rel="noopener noreferrer" size="sm">
            {content.nav.cta}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((state) => !state)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 lg:hidden"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="text-lg text-slate-700">{isMenuOpen ? '×' : '☰'}</span>
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="container space-y-5 py-5">
            <nav className="flex flex-col gap-3">
              {content.nav.links.map((item) => (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  className="text-sm font-medium text-slate-700"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center justify-between">
              <div className="inline-flex rounded-full border border-slate-200 p-1">
                <button
                  type="button"
                  onClick={() => setLocale('tr')}
                  className={clsx(
                    'rounded-full px-3 py-1 text-xs font-semibold transition-colors',
                    locale === 'tr' ? 'bg-accent-600 text-white' : 'text-slate-600'
                  )}
                >
                  TR
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  className={clsx(
                    'rounded-full px-3 py-1 text-xs font-semibold transition-colors',
                    locale === 'en' ? 'bg-accent-600 text-white' : 'text-slate-600'
                  )}
                >
                  EN
                </button>
              </div>

              <Button
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                onClick={() => setIsMenuOpen(false)}
              >
                {content.nav.cta}
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
