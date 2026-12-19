'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import type { Skill, Tense } from '../../data/tenses'
import { getComic } from '../../data/comics'
import {
  correctAnswer,
  daysUntil,
  diagnosticItems,
  isDue,
  learningPlan,
  nextReview,
  scoreDiagnostic,
  shuffle,
  skillStatus,
  type DiagnosticResults
} from '../../lib/tenses/check'
import { saveDiagnostic, saveSkillReview, useTenseProgress } from '../../lib/tenses/progress'
import { Formula, FormulaLegend } from './Formula'
import { METHODS, STATUS_LABEL } from './methods'
import { Runner, type RunItem, type RunSummary } from './Runner'
import { Timeline } from './Timeline'

type Screen =
  | { name: 'overview' }
  | { name: 'diagnostic' }
  | { name: 'result'; results: DiagnosticResults; items: RunItem[]; summary: RunSummary }
  | { name: 'skill'; skill: Skill }
  | { name: 'practice'; skill: Skill; review: boolean; items: RunItem[] }
  | { name: 'done'; skill: Skill; mistakes: number; days: number }

const REVIEW_SIZE = 6

export function TenseClient({ tense, nextTense }: { tense: Tense; nextTense?: { id: string; title: string } }) {
  const [screen, setScreen] = useState<Screen>({ name: 'overview' })
  const [now] = useState(() => Date.now())
  const progress = useTenseProgress(tense.id)
  const results = progress.diagnostic?.results
  const plan = results ? learningPlan(tense, results) : []

  const top = () => window.scrollTo({ top: 0 })
  const go = (s: Screen) => {
    setScreen(s)
    top()
  }

  const startDiagnostic = () => go({ name: 'diagnostic' })

  const startPractice = (skill: Skill, review: boolean) => {
    const pool = review ? shuffle([...skill.exercises, ...skill.check]).slice(0, REVIEW_SIZE) : shuffle(skill.exercises)
    go({
      name: 'practice',
      skill,
      review,
      items: pool.map((exercise, k) => ({ key: `${skill.id}:${k}`, exercise }))
    })
  }

  const finishPractice = (skill: Skill, summary: RunSummary) => {
    const t = Date.now()
    const review = nextReview(progress.skills?.[skill.id], summary.mistakes, t)
    saveSkillReview(tense.id, skill.id, review)
    go({ name: 'done', skill, mistakes: summary.mistakes, days: daysUntil(review, t) })
  }

  const backButton =
    screen.name === 'overview' ? (
      <Link href="/tenses" className="text-sm text-gray-500 hover:text-gray-800">
        ← Усі часи
      </Link>
    ) : (
      <button onClick={() => go({ name: 'overview' })} className="text-sm text-gray-500 hover:text-gray-800">
        ← {tense.title}
      </button>
    )

  return (
    <main className="mx-auto max-w-3xl p-6">
      {backButton}

      {screen.name === 'overview' && (
        <Overview
          tense={tense}
          results={results}
          plan={plan}
          progress={progress}
          now={now}
          onDiagnostic={startDiagnostic}
          onSkill={skill => go({ name: 'skill', skill })}
          onReview={skill => startPractice(skill, true)}
          nextTense={nextTense}
        />
      )}

      {screen.name === 'diagnostic' && (
        <DiagnosticScreen
          tense={tense}
          onFinish={(items, summary) => {
            const r = scoreDiagnostic(
              items.map(it => ({ key: it.key, skillId: it.key.split(':')[0], exercise: it.exercise })),
              summary.correctKeys
            )
            saveDiagnostic(tense.id, r)
            go({ name: 'result', results: r, items, summary })
          }}
        />
      )}

      {screen.name === 'result' && (
        <ResultScreen
          tense={tense}
          results={screen.results}
          items={screen.items}
          summary={screen.summary}
          onSkill={skill => go({ name: 'skill', skill })}
          nextTense={nextTense}
        />
      )}

      {screen.name === 'skill' && <SkillScreen tense={tense} skill={screen.skill} onPractice={() => startPractice(screen.skill, false)} />}

      {screen.name === 'practice' && (
        <section className="mt-4">
          <h1 className="mb-1 text-xl font-bold text-gray-900">
            {screen.review ? '🔁 Повторення' : '💪 Тренування'}: {screen.skill.title}
          </h1>
          <p className="mb-4 text-sm text-gray-500">
            {screen.review
              ? 'Кілька завдань, щоб перевірити, чи правило не забулося.'
              : 'Помилкові завдання повернуться трохи згодом: тренування закінчиться, коли все буде правильно.'}
          </p>
          <Runner
            key={screen.skill.id + (screen.review ? '-r' : '')}
            items={screen.items}
            mode="practice"
            onFinish={summary => finishPractice(screen.skill, summary)}
          />
        </section>
      )}

      {screen.name === 'done' && (
        <DoneScreen
          tense={tense}
          skill={screen.skill}
          mistakes={screen.mistakes}
          days={screen.days}
          nextSkill={plan.find(s => s.id !== screen.skill.id && !progress.skills?.[s.id])}
          onSkill={skill => go({ name: 'skill', skill })}
          onOverview={() => go({ name: 'overview' })}
          onDiagnostic={startDiagnostic}
        />
      )}
    </main>
  )
}

// ---------- Огляд часу ----------

function Overview({
  tense,
  results,
  plan,
  progress,
  now,
  onDiagnostic,
  onSkill,
  onReview,
  nextTense
}: {
  tense: Tense
  results?: DiagnosticResults
  plan: Skill[]
  progress: ReturnType<typeof useTenseProgress>
  now: number
  onDiagnostic: () => void
  onSkill: (s: Skill) => void
  onReview: (s: Skill) => void
  nextTense?: { id: string; title: string }
}) {
  const total = tense.skills.reduce((n, s) => n + s.check.length, 0)
  const due = tense.skills.filter(s => isDue(progress.skills?.[s.id], now))

  return (
    <>
      <div className="mt-2 flex items-center gap-2 text-sm font-bold text-indigo-700">
        <span className="rounded-full bg-indigo-50 px-2.5 py-0.5">{tense.level}</span>
        <span>{tense.symbol}</span>
      </div>
      <h1 className="mt-1 text-3xl font-extrabold text-gray-900">{tense.title}</h1>
      <p className="text-gray-500">{tense.ua}</p>
      <p className="mt-2 text-lg text-gray-800">{tense.tagline}</p>

      <div className="mt-4">
        <Timeline kind={tense.timeline} />
      </div>

      {getComic(tense.id) && (
        <Link
          href={`/tenses/${tense.id}/comic`}
          className="mt-4 flex items-center gap-4 rounded-2xl border-2 border-fuchsia-300 bg-gradient-to-r from-sky-50 to-fuchsia-50 p-4 transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="text-4xl">🦸</div>
          <div>
            <div className="text-lg font-bold text-fuchsia-900">Комікс «{getComic(tense.id)!.title}»</div>
            <div className="text-sm text-fuchsia-800">Супергерої, мінімум читання й багато ігор: вивчайте {tense.title} разом із загоном.</div>
          </div>
        </Link>
      )}

      {!results ? (
        <div className="mt-6 rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-5">
          <div className="text-lg font-bold text-indigo-900">🔍 Крок 1. Діагностика</div>
          <p className="mt-1 text-indigo-900">
            {total} коротких питань (~5 хв) перевірять кожну частину теми окремо: значення, форму, правопис. За результатом
            складемо план — вчитимемо лише те, де є проблема.
          </p>
          <p className="mt-2 text-sm text-indigo-800">
            Порада: не вгадуйте. Якщо не знаєте відповіді — натисніть «Не знаю», так план буде точнішим.
          </p>
          <button onClick={onDiagnostic} className="mt-4 rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">
            Почати діагностику
          </button>
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="text-lg font-bold text-gray-900">📋 План навчання</div>
            <button onClick={onDiagnostic} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">
              Пройти діагностику ще раз
            </button>
          </div>
          {plan.length === 0 && due.length === 0 && (
            <p className="mt-2 text-emerald-700">
              Діагностика не виявила проблем — чудово! {nextTense ? `Можна переходити до ${nextTense.title}.` : ''}
            </p>
          )}
          {due.length > 0 && (
            <p className="mt-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
              🔁 Час повторити: {due.map(s => s.title).join(', ')}. Повторення через кілька днів — найкращий спосіб не забути правило.
            </p>
          )}
          <ul className="mt-3 divide-y divide-gray-100">
            {tense.skills.map(skill => (
              <SkillRow key={skill.id} skill={skill} result={results[skill.id]} review={progress.skills?.[skill.id]} now={now} onSkill={onSkill} onReview={onReview} />
            ))}
          </ul>
          {nextTense && plan.every(s => progress.skills?.[s.id]) && (
            <Link href={`/tenses/${nextTense.id}`} className="mt-4 inline-block font-semibold text-indigo-600 hover:text-indigo-800">
              Наступний час: {nextTense.title} →
            </Link>
          )}
        </div>
      )}

      <section className="mt-8">
        <h2 className="text-xl font-bold text-gray-900">📌 Шпаргалка</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <div className="font-bold text-gray-800">Коли вживаємо</div>
            <ul className="mt-2 space-y-1.5 text-sm text-gray-700">
              {tense.when.map(w => (
                <li key={w}>• {w}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <div className="font-bold text-gray-800">Слова-підказки</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {tense.markers.map(m => (
                <span key={m} className="rounded-full bg-violet-50 px-2.5 py-1 text-sm font-medium text-violet-800">
                  {m}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-gray-500">Підказки допомагають, але їх може не бути: головне — зміст речення.</p>
          </div>
        </div>
        <div className="mt-4 rounded-2xl border border-gray-100 bg-white p-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="font-bold text-gray-800">Як утворюється</div>
            <FormulaLegend />
          </div>
          <div className="divide-y divide-gray-100">
            {tense.forms.map(f => (
              <div key={f.label} className="py-2">
                <div className="text-xs font-bold uppercase tracking-wide text-gray-400">{f.label}</div>
                <Formula text={f.formula} className="text-gray-800" />
                <div className="text-sm italic text-gray-500">{f.example}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function SkillRow({
  skill,
  result,
  review,
  now,
  onSkill,
  onReview
}: {
  skill: Skill
  result?: [number, number]
  review?: { stage: number; due: number; at: number }
  now: number
  onSkill: (s: Skill) => void
  onReview: (s: Skill) => void
}) {
  const status = result ? skillStatus(result) : undefined
  const label = status ? STATUS_LABEL[status] : undefined
  const method = METHODS[skill.kind]

  let action: ReactNode
  if (review && isDue(review, now)) {
    action = (
      <button onClick={() => onReview(skill)} className="rounded-lg bg-amber-500 px-3 py-1.5 text-sm font-bold text-white hover:bg-amber-600">
        🔁 Повторити
      </button>
    )
  } else if (review) {
    const days = daysUntil(review, now)
    action = <span className="text-xs font-semibold text-emerald-700">✓ Опрацьовано · повтор через {days} дн.</span>
  } else if (status && status !== 'ok') {
    action = (
      <button onClick={() => onSkill(skill)} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-bold text-white hover:bg-indigo-700">
        Вчити
      </button>
    )
  } else {
    action = (
      <button onClick={() => onSkill(skill)} className="text-sm font-semibold text-gray-400 hover:text-gray-700">
        Правило
      </button>
    )
  }

  return (
    <li className="flex flex-wrap items-center justify-between gap-2 py-3">
      <div>
        <div className="font-semibold text-gray-900">
          {method.icon} {skill.title}
        </div>
        {label && result && (
          <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-bold ${label.className}`}>
            {label.icon} {label.text} · {result[0]}/{result[1]}
          </span>
        )}
      </div>
      {action}
    </li>
  )
}

// ---------- Діагностика ----------

function DiagnosticScreen({ tense, onFinish }: { tense: Tense; onFinish: (items: RunItem[], s: RunSummary) => void }) {
  const [items] = useState<RunItem[]>(() =>
    shuffle(diagnosticItems(tense)).map(it => ({ key: it.key, exercise: it.exercise }))
  )
  return (
    <section className="mt-4">
      <h1 className="text-xl font-bold text-gray-900">🔍 Діагностика: {tense.title}</h1>
      <p className="mb-4 text-sm text-gray-500">Відповіді покажемо в кінці. Не знаєте — сміливо натискайте «Не знаю».</p>
      <Runner items={items} mode="test" onFinish={summary => onFinish(items, summary)} />
    </section>
  )
}

function ResultScreen({
  tense,
  results,
  items,
  summary,
  onSkill,
  nextTense
}: {
  tense: Tense
  results: DiagnosticResults
  items: RunItem[]
  summary: RunSummary
  onSkill: (s: Skill) => void
  nextTense?: { id: string; title: string }
}) {
  const plan = learningPlan(tense, results)
  const correct = summary.correctKeys.size
  const wrong = items.filter(it => !summary.correctKeys.has(it.key))

  return (
    <section className="mt-4">
      <h1 className="text-2xl font-bold text-gray-900">Результат діагностики</h1>
      <p className="mt-1 text-gray-600">
        Правильно {correct} з {items.length}.{' '}
        {plan.length === 0 ? 'Проблем не виявлено!' : `Є над чим попрацювати: ${plan.length} ${plan.length === 1 ? 'навичка' : 'навички'}.`}
      </p>

      <div className="mt-4 space-y-3">
        {tense.skills.map(skill => {
          const r = results[skill.id]
          const status = skillStatus(r)
          const label = STATUS_LABEL[status]
          return (
            <div key={skill.id} className="rounded-2xl border border-gray-100 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-semibold text-gray-900">{skill.title}</div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${label.className}`}>
                  {label.icon} {label.text} · {r[0]}/{r[1]}
                </span>
              </div>
              {status !== 'ok' && <p className="mt-1 text-sm text-gray-600">{skill.problem}</p>}
            </div>
          )
        })}
      </div>

      {plan.length > 0 ? (
        <div className="mt-6 rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-5">
          <div className="text-lg font-bold text-indigo-900">📋 Ваш план</div>
          <ol className="mt-3 space-y-3">
            {plan.map((skill, k) => (
              <li key={skill.id} className="flex gap-3">
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">{k + 1}</span>
                <div>
                  <div className="font-semibold text-indigo-950">{skill.title}</div>
                  <div className="text-sm text-indigo-800">
                    Метод: {METHODS[skill.kind].icon} {METHODS[skill.kind].name}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <button onClick={() => onSkill(plan[0])} className="mt-4 rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">
            Почати: {plan[0].title} →
          </button>
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
          <div className="text-lg font-bold">🎉 Чудово!</div>
          <p className="mt-1">Цей час засвоєно. Щоб не забути, час від часу проходьте змішане повторення.</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {nextTense && (
              <Link href={`/tenses/${nextTense.id}`} className="rounded-xl bg-emerald-600 px-5 py-2.5 font-bold text-white hover:bg-emerald-700">
                Далі: {nextTense.title} →
              </Link>
            )}
            <Link href="/tenses/mix" className="rounded-xl border-2 border-emerald-600 px-5 py-2.5 font-bold text-emerald-700">
              Змішане повторення
            </Link>
          </div>
        </div>
      )}

      {wrong.length > 0 && (
        <details className="mt-6 rounded-2xl border border-gray-100 bg-white p-4">
          <summary className="cursor-pointer font-semibold text-gray-800">Розбір помилок ({wrong.length})</summary>
          <ul className="mt-3 space-y-3">
            {wrong.map(it => {
              const ex = it.exercise
              const given = summary.answers[it.key]
              return (
                <li key={it.key} className="rounded-xl bg-gray-50 p-3 text-sm">
                  <div className="font-semibold text-gray-900">{ex.type === 'order' ? `Склади: «${ex.translation}»` : ex.prompt}</div>
                  <div className="mt-1 text-rose-700">Ваша відповідь: {given ? given : '— (не знаю)'}</div>
                  <div className="text-emerald-700">Правильно: {correctAnswer(ex)}</div>
                  <div className="mt-1 text-gray-600">{ex.explain}</div>
                </li>
              )
            })}
          </ul>
        </details>
      )}
    </section>
  )
}

// ---------- Правило навички ----------

function SkillScreen({ tense, skill, onPractice }: { tense: Tense; skill: Skill; onPractice: () => void }) {
  const method = METHODS[skill.kind]
  return (
    <section className="mt-4">
      <div className="text-sm font-bold text-indigo-700">{tense.title}</div>
      <h1 className="text-2xl font-bold text-gray-900">{skill.title}</h1>

      {skill.kind === 'meaning' || skill.kind === 'contrast' ? (
        <div className="mt-4">
          <Timeline kind={tense.timeline} />
        </div>
      ) : null}

      <div className="mt-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="font-bold text-gray-900">📖 Правило</div>
        <ul className="mt-2 space-y-2 text-gray-800">
          {skill.rule.text.map(t => (
            <li key={t}>• {t}</li>
          ))}
        </ul>
        {skill.rule.formula && (
          <div className="mt-4 rounded-xl bg-gray-50 p-3">
            <div className="mb-2">
              <FormulaLegend />
            </div>
            {skill.rule.formula.map(f => (
              <div key={f}>
                <Formula text={f} className="text-lg text-gray-900" />
              </div>
            ))}
          </div>
        )}
        <div className="mt-4 space-y-2">
          {skill.rule.examples.map(ex => (
            <div key={ex.en} className="rounded-xl border border-gray-100 p-3">
              <div className="font-semibold text-gray-900">{ex.en}</div>
              <div className="text-sm text-gray-500">{ex.ua}</div>
            </div>
          ))}
        </div>
        {skill.rule.trap && <div className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">⚠️ {skill.rule.trap}</div>}
      </div>

      <div className="mt-4 rounded-2xl border border-gray-100 bg-white p-5">
        <div className="font-bold text-gray-900">
          {method.icon} Як вчимо: {method.name}
        </div>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-gray-700">
          {method.steps.map(s => (
            <li key={s}>{s}</li>
          ))}
          <li>Повторюємо через 1 → 3 → 7 → 14 → 30 днів: нагадування з’явиться на сторінці часу.</li>
        </ol>
      </div>

      <div className="mt-4 rounded-2xl bg-sky-50 p-5 text-sky-950">
        <div className="font-bold">👨‍👩‍👧 Гра з батьками (без гаджетів)</div>
        <p className="mt-1 text-sm">{skill.game}</p>
      </div>

      <button onClick={onPractice} className="mt-6 w-full rounded-xl bg-indigo-600 px-6 py-3 text-lg font-bold text-white hover:bg-indigo-700 sm:w-auto">
        💪 Тренуватися ({skill.exercises.length} завдань)
      </button>
    </section>
  )
}

function DoneScreen({
  tense,
  skill,
  mistakes,
  days,
  nextSkill,
  onSkill,
  onOverview,
  onDiagnostic
}: {
  tense: Tense
  skill: Skill
  mistakes: number
  days: number
  nextSkill?: Skill
  onSkill: (s: Skill) => void
  onOverview: () => void
  onDiagnostic: () => void
}) {
  return (
    <section className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm">
      <div className="text-5xl">{mistakes === 0 ? '🏆' : '💪'}</div>
      <h1 className="mt-2 text-2xl font-bold text-gray-900">{skill.title}: готово!</h1>
      <p className="mt-1 text-gray-600">
        {mistakes === 0 ? 'Жодної помилки з першої спроби!' : `Помилок з першої спроби: ${mistakes}. Усі виправлено.`}
      </p>
      <p className="mt-2 text-sm text-gray-500">
        Наступне повторення — через {days} {days === 1 ? 'день' : days < 5 ? 'дні' : 'днів'}. Нагадування буде на сторінці «{tense.title}».
      </p>
      <div className="mt-5 flex flex-col items-center gap-3">
        {nextSkill ? (
          <button onClick={() => onSkill(nextSkill)} className="rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">
            Далі за планом: {nextSkill.title} →
          </button>
        ) : (
          <button onClick={onDiagnostic} className="rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">
            🔍 Перевірити себе: діагностика ще раз
          </button>
        )}
        <button onClick={onOverview} className="text-sm font-semibold text-gray-500 hover:text-gray-800">
          До плану
        </button>
      </div>
    </section>
  )
}
