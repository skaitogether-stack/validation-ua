import { Fragment } from 'react'

// Кольоровий «конструктор» речення: однакові ролі слів завжди одного кольору
const PART_STYLES: Record<string, string> = {
  s: 'bg-sky-100 text-sky-800', // хто (підмет)
  a: 'bg-rose-100 text-rose-800', // помічник
  v: 'bg-emerald-100 text-emerald-800', // дієслово
  e: 'bg-amber-200 text-amber-900', // закінчення
  x: 'bg-violet-100 text-violet-800' // слово-підказка
}

export const FORMULA_LEGEND = [
  { key: 's', label: 'хто' },
  { key: 'a', label: 'помічник' },
  { key: 'v', label: 'дієслово' },
  { key: 'e', label: 'закінчення' },
  { key: 'x', label: 'підказка' }
]

export function Formula({ text, className = '' }: { text: string; className?: string }) {
  const parts: { kind?: string; text: string }[] = []
  const re = /\{([savex])\|([^}]+)\}/g
  let last = 0
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) })
    parts.push({ kind: m[1], text: m[2] })
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push({ text: text.slice(last) })

  return (
    <span className={`leading-8 ${className}`}>
      {parts.map((p, k) =>
        p.kind ? (
          <span key={k} className={`rounded-md px-1.5 py-0.5 font-semibold ${PART_STYLES[p.kind]}`}>
            {p.text}
          </span>
        ) : (
          <Fragment key={k}>{p.text}</Fragment>
        )
      )}
    </span>
  )
}

export function FormulaLegend() {
  return (
    <div className="flex flex-wrap gap-1.5 text-xs">
      {FORMULA_LEGEND.map(item => (
        <span key={item.key} className={`rounded-md px-1.5 py-0.5 font-semibold ${PART_STYLES[item.key]}`}>
          {item.label}
        </span>
      ))}
    </div>
  )
}
