import Link from 'next/link'
import { useLocale } from '@/components/providers/LocaleProvider'
import { createWhatsappLink, defaultEmail, defaultPhone, instagramProfileUrl } from '@/lib/contact'

export function Footer() {
  const { content } = useLocale()
  const whatsappLink = createWhatsappLink('Merhaba, detaylı bilgi almak istiyorum.')

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.2fr,1fr,1fr]">
        <div className="space-y-3">
          <p className="text-xl font-semibold text-slate-900">esterbo</p>
          <p className="max-w-sm text-sm text-slate-600">{content.footer.description}</p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">{content.footer.linksTitle}</p>
          <div className="flex flex-col gap-2 text-sm text-slate-700">
            {content.nav.links.map((item) => (
              <Link key={item.href + item.label} href={item.href} className="hover:text-accent-700">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">{content.footer.contactTitle}</p>
          <div className="flex flex-col gap-2 text-sm text-slate-700">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-accent-700">
              WhatsApp: {defaultPhone}
            </a>
            <a href={`mailto:${defaultEmail}`} className="hover:text-accent-700">
              {defaultEmail}
            </a>
            <a href={instagramProfileUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-700">
              Instagram: @esterbo
            </a>
            <p>{content.common.istanbul}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">{content.footer.rights}</div>
    </footer>
  )
}
