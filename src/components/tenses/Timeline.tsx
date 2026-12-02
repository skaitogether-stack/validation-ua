import type { TimelineKind } from '../../data/tenses'

// Часова шкала: робить абстрактний час видимим. Точка • — коротка дія, хвиля 〰️ — дія триває,
// стрілка ↗️ — минуле, пов’язане з «зараз»

const NOW = 180
const Y = 44

function wave(from: number, to: number) {
  let d = `M ${from} ${Y}`
  for (let x = from; x < to; x += 16) d += ` q 4 -12 8 0 q 4 12 8 0`
  return d
}

const CAPTIONS: Record<TimelineKind, string> = {
  habit: 'Повторюється знову й знову: учора, сьогодні, завтра',
  now: 'Триває саме зараз, у цей момент',
  past: 'Сталося й закінчилось у минулому',
  'past-progress': 'Тривало в минулому (хвиля), і тут сталася подія (точка)',
  future: 'Станеться в майбутньому',
  plan: 'Рішення вже є зараз → дія в майбутньому',
  perfect: 'Сталося в минулому, але важливе зараз'
}

export function Timeline({ kind }: { kind: TimelineKind }) {
  return (
    <figure className="rounded-2xl border border-gray-100 bg-white p-4">
      <svg viewBox="0 0 360 80" className="w-full" role="img" aria-label={CAPTIONS[kind]}>
        <defs>
          <marker id={`arrow-${kind}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed" />
          </marker>
        </defs>
        <line x1="10" y1={Y} x2="350" y2={Y} stroke="#d1d5db" strokeWidth="2" />
        <line x1={NOW} y1={Y - 22} x2={NOW} y2={Y + 14} stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" />
        <text x={NOW} y="12" textAnchor="middle" fontSize="11" fill="#ef4444" fontWeight="700">ЗАРАЗ</text>
        <text x="60" y="76" textAnchor="middle" fontSize="11" fill="#9ca3af">минуле</text>
        <text x="300" y="76" textAnchor="middle" fontSize="11" fill="#9ca3af">майбутнє</text>

        {kind === 'habit' &&
          [40, 80, 120, 160, 200, 240, 280, 320].map(x => <circle key={x} cx={x} cy={Y} r="5" fill="#0284c7" />)}
        {kind === 'now' && <path d={wave(140, 220)} fill="none" stroke="#059669" strokeWidth="3" />}
        {kind === 'past' && <circle cx="80" cy={Y} r="7" fill="#0284c7" />}
        {kind === 'past-progress' && (
          <>
            <path d={wave(30, 126)} fill="none" stroke="#059669" strokeWidth="3" />
            <circle cx="90" cy={Y} r="7" fill="#e11d48" />
            <text x="90" y="24" textAnchor="middle" fontSize="14">⚡</text>
          </>
        )}
        {kind === 'future' && <circle cx="280" cy={Y} r="7" fill="#0284c7" />}
        {kind === 'plan' && (
          <>
            <circle cx={NOW} cy={Y} r="5" fill="#7c3aed" />
            <line x1={NOW + 8} y1={Y} x2="268" y2={Y} stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="6 4" markerEnd={`url(#arrow-${kind})`} />
            <circle cx="280" cy={Y} r="7" fill="#0284c7" />
          </>
        )}
        {kind === 'perfect' && (
          <>
            <circle cx="80" cy={Y} r="7" fill="#0284c7" />
            <path d={`M 86 ${Y - 6} Q 130 0 ${NOW - 6} ${Y - 8}`} fill="none" stroke="#7c3aed" strokeWidth="2.5" markerEnd={`url(#arrow-${kind})`} />
          </>
        )}
      </svg>
      <figcaption className="mt-1 text-center text-sm text-gray-600">{CAPTIONS[kind]}</figcaption>
    </figure>
  )
}
