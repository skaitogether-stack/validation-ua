'use client'

import { useState } from 'react'
import Link from 'next/link'
import { tenses, type Tense } from '../../data/tenses'
import { shuffle } from '../../lib/tenses/check'
import { useAllTensesProgress } from '../../lib/tenses/progress'
import { Runner, type RunItem, type RunSummary } from './Runner'

const SIZE = 12

// Змішане повторення (interleaving): завдання з різних часів упереміш.
// Беремо часи, з якими учень уже працював; якщо таких менше двох — усі часи.
function buildItems(pool: Tense[]): RunItem[] {
  const perTense = pool.map(tense =>
    shuffle(
      tense.skills.flatMap(skill =>
        // контраст і значення — у пріоритеті, бо саме вони вчать обирати час
        [...skill.exercises, ...skill.check].map((exercise, k) => ({
          key: `${tense.id}:${skill.id}:${k}`,
          exercise,
          weight: skill.kind === 'contrast' || skill.kind === 'meaning' ? 0 : 1
        }))
      )
    ).sort((a, b) => a.weight - b.weight)
  )
  const items: RunItem[] = []
  for (let round = 0; items.length < SIZE && perTense.some(list => list.length > round); round++) {
    for (const list of perTense) {
      const it = list[round]
      if (it && items.length < SIZE) items.push({ key: it.key, exercise: it.exercise })
    }
  }
  return shuffle(items)
}

export function MixClient() {
  const all = useAllTensesProgress()
  const started = tenses.filter(t => all[t.id]?.diagnostic || all[t.id]?.skills)
  const pool = started.length >= 2 ? started : tenses
  const [run, setRun] = useState<{ items: RunItem[]; summary?: RunSummary } | null>(null)

  const start = () => {
    setRun({ items: buildItems(pool) })
    window.scrollTo({ top: 0 })
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link href="/tenses" className="text-sm text-gray-500 hover:text-gray-800">
        ← Усі часи
      </Link>
      <h1 className="mt-2 text-2xl font-bold text-gray-900">🔀 Змішане повторення</h1>

      {!run && (
        <div className="mt-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-gray-700">
            {SIZE} завдань з різних часів упереміш. У кожному треба самому зрозуміти, який час тут потрібен — так мозок учиться їх
            розрізняти, а не просто повторювати одну формулу.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {pool.map(t => (
              <span key={t.id} className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                {t.title}
              </span>
            ))}
          </div>
          {started.length < 2 && (
            <p className="mt-3 text-sm text-gray-500">
              Поки що беремо всі часи. Коли пройдете діагностику хоча б двох часів, повторення буде лише з них.
            </p>
          )}
          <button onClick={start} className="mt-4 rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">
            Почати
          </button>
        </div>
      )}

      {run && !run.summary && (
        <div className="mt-4">
          <Runner items={run.items} mode="practice" onFinish={summary => setRun({ ...run, summary })} />
        </div>
      )}

      {run?.summary && <MixResult items={run.items} summary={run.summary} onAgain={start} />}
    </main>
  )
}

function MixResult({ items, summary, onAgain }: { items: RunItem[]; summary: RunSummary; onAgain: () => void }) {
  const byTense = new Map<string, [number, number]>()
  for (const it of items) {
    const id = it.key.split(':')[0]
    const [c, t] = byTense.get(id) ?? [0, 0]
    byTense.set(id, [c + (summary.correctKeys.has(it.key) ? 1 : 0), t + 1])
  }
  const correct = summary.correctKeys.size
  const percent = Math.round((correct / items.length) * 100)

  return (
    <section className="mt-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="text-center">
        <div className="text-5xl">{percent >= 80 ? '🏆' : '💪'}</div>
        <div className="mt-2 text-2xl font-bold text-gray-900">
          {correct} з {items.length} з першої спроби ({percent}%)
        </div>
        <p className="mt-1 text-gray-600">
          {percent >= 80 ? 'Чудово! Можна братися за наступний час.' : 'Варто ще попрацювати з часами, де були помилки.'}
        </p>
      </div>
      <ul className="mt-5 divide-y divide-gray-100">
        {tenses
          .filter(t => byTense.has(t.id))
          .map(t => {
            const [c, total] = byTense.get(t.id)!
            return (
              <li key={t.id} className="flex items-center justify-between py-2">
                <Link href={`/tenses/${t.id}`} className="font-semibold text-indigo-700 hover:text-indigo-900">
                  {t.title}
                </Link>
                <span className={`text-sm font-bold ${c === total ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {c}/{total}
                </span>
              </li>
            )
          })}
      </ul>
      <div className="mt-5 text-center">
        <button onClick={onAgain} className="rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">
          Ще раз
        </button>
      </div>
    </section>
  )
}
