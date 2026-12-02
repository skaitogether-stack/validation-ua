'use client'

import { useState } from 'react'
import Link from 'next/link'
import { tenses } from '../../data/tenses'
import { isDue, learningPlan } from '../../lib/tenses/check'
import { useAllTensesProgress, type TenseProgress } from '../../lib/tenses/progress'

function tenseStatus(tense: (typeof tenses)[number], progress: TenseProgress | undefined, now: number) {
  if (!progress?.diagnostic) return { text: 'Почніть з діагностики', className: 'bg-gray-100 text-gray-600' }
  if (tense.skills.some(s => isDue(progress.skills?.[s.id], now))) {
    return { text: '🔁 Час повторити', className: 'bg-amber-100 text-amber-800' }
  }
  const left = learningPlan(tense, progress.diagnostic.results).filter(s => !progress.skills?.[s.id])
  if (left.length > 0) return { text: `📋 У плані: ${left.length}`, className: 'bg-indigo-100 text-indigo-800' }
  return { text: '✅ Засвоєно', className: 'bg-emerald-100 text-emerald-800' }
}

const STEPS = [
  { icon: '🔍', title: 'Діагностика', text: 'Короткий тест на початку кожного часу перевіряє окремо значення, форму й правопис.' },
  { icon: '📋', title: 'План під проблему', text: 'Вчимо лише те, де є помилки. Метод обираємо за типом проблеми.' },
  { icon: '🔁', title: 'Повторення', text: 'Нагадування через 1, 3, 7, 14 і 30 днів та змішані тести, щоб не плутати часи.' }
]

export function TensesHome() {
  const all = useAllTensesProgress()
  const [now] = useState(() => Date.now())

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-1 text-2xl font-bold">Часи англійської мови ⏳</h1>
      <p className="mb-6 text-sm text-gray-500">
        Від Present Simple до Present Perfect: кожен час починається з діагностики, а план навчання будується під виявлені проблеми.
      </p>

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {STEPS.map(step => (
          <div key={step.title} className="rounded-2xl border border-gray-100 bg-white p-4">
            <div className="text-2xl">{step.icon}</div>
            <div className="mt-1 font-bold text-gray-900">{step.title}</div>
            <div className="text-sm text-gray-600">{step.text}</div>
          </div>
        ))}
      </div>

      <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-4 text-sm text-gray-700">
        <div className="mb-2 font-bold text-gray-900">Три символи, щоб не плутати часи</div>
        <div className="grid gap-2 sm:grid-cols-3">
          <div>
            <span className="text-lg font-bold text-sky-700">•</span> <b>Simple</b> — факт, звичка або завершена дія
          </div>
          <div>
            <span className="text-lg font-bold text-emerald-700">〰️</span> <b>Continuous</b> — дія триває в певний момент
          </div>
          <div>
            <span className="text-lg font-bold text-violet-700">↗️</span> <b>Perfect</b> — минуле, важливе зараз
          </div>
        </div>
      </div>

      <h2 className="mb-3 text-lg font-bold text-gray-900">Часи по порядку вивчення</h2>
      <div className="grid gap-3">
        {tenses.map((tense, k) => {
          const status = tenseStatus(tense, all[tense.id], now)
          return (
            <Link
              key={tense.id}
              href={`/tenses/${tense.id}`}
              className="flex items-center gap-4 rounded-2xl border border-gray-100 border-l-4 border-l-indigo-400 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 font-bold text-indigo-700">
                {k + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-lg font-bold text-gray-900">{tense.title}</span>
                  <span className="text-sm text-gray-500">{tense.ua}</span>
                </div>
                <div className="text-sm text-gray-600">{tense.tagline}</div>
                <span className={`mt-1.5 inline-block rounded-full px-2.5 py-1 text-xs font-bold ${status.className}`}>{status.text}</span>
              </div>
            </Link>
          )
        })}
      </div>

      <Link
        href="/tenses/mix"
        className="mt-6 flex items-center gap-4 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
      >
        <div className="text-3xl">🔀</div>
        <div>
          <div className="text-lg font-bold text-amber-900">Змішане повторення</div>
          <div className="text-sm text-amber-800">
            Завдання з різних часів упереміш: треба щоразу вирішувати, який час потрібен. Найкраще тренування, щоб не плутати часи.
          </div>
        </div>
      </Link>

      <details className="mt-6 rounded-2xl border border-gray-100 bg-white p-4 text-sm text-gray-700">
        <summary className="cursor-pointer font-bold text-gray-900">👨‍👩‍👧 Поради для батьків</summary>
        <ul className="mt-3 space-y-2">
          <li>• 15–20 хвилин щодня ефективніші, ніж 2 години раз на тиждень.</li>
          <li>• Спочатку значення, потім форма: дитина має розуміти, <i>коли</i> вживати час, а не лише як його утворити.</li>
          <li>• Наступний час — коли змішане повторення проходить на 80% і більше.</li>
          <li>• Самоперевірка працює краще за перечитування правила: нехай дитина спершу спробує пригадати.</li>
          <li>• Гра без гаджетів з кожного правила — найкращий спосіб перенести граматику в живу мову.</li>
          <li>• Хваліть за стратегію («ти перевірив -s!»), а не лише за правильну відповідь.</li>
        </ul>
      </details>
    </main>
  )
}
