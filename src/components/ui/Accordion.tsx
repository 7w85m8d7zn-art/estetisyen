'use client'

import { useState } from 'react'
import clsx from 'clsx'

interface AccordionItem {
  id: string
  title: string
  content: string
}

interface AccordionProps {
  items: AccordionItem[]
  className?: string
}

export function Accordion({ items, className }: AccordionProps) {
  const [openItemId, setOpenItemId] = useState<string | null>(items[0]?.id || null)

  return (
    <div className={clsx('space-y-3', className)}>
      {items.map((item) => {
        const isOpen = openItemId === item.id

        return (
          <div key={item.id} className="rounded-xl border border-slate-200 bg-white">
            <button
              type="button"
              onClick={() => setOpenItemId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-medium text-slate-900">{item.title}</span>
              <span className="text-xl leading-none text-accent-700">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && <div className="border-t border-slate-200 px-5 py-4 text-sm text-slate-600">{item.content}</div>}
          </div>
        )
      })}
    </div>
  )
}
