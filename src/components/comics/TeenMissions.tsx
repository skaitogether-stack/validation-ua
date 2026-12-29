'use client'

import { useState, type ReactNode } from 'react'
import type { ContrastStep, SituationStep, WriteStep } from '../../data/comics'
import { shuffle } from '../../lib/tenses/check'
import { speak } from '../../lib/comics/speech'
import { checkAboutMe } from '../../lib/comics/writing'
import { Feedback, MissionFrame, NextButton, type FeedbackState } from './Mission'
import { Marked, SpeakButton } from './Panel'
import s from './comic.module.css'

// Кроки епізодів для 12–15 років: контраст двох значень, вибір за ситуацією, власні речення.
// Обґрунтування — .claude/skills/explain-for-teens

type Done = (mistakes: number) => void

// ---------- Правило: два значення поруч ----------

export function ContrastCard({ step }: { step: ContrastStep }) {
  return (
    <div className={`${s.panel} bg-white p-4 sm:p-5`}>
      <h2 className="text-2xl font-black text-gray-900">{step.title}</h2>
      <p className="mt-2 text-base font-semibold text-gray-800">{step.intro}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {step.sides.map(side => (
          <div key={side.en} className="rounded-2xl border-[3px] border-gray-900 bg-sky-50 p-4">
            <div className="text-lg font-black text-gray-900">{side.label}</div>
            <div className="my-2 text-5xl" aria-hidden>
              {side.icon}
            </div>
            <div className="text-base text-gray-800">{side.scene}</div>
            <div className="mt-3 flex items-center gap-2">
              <span className="flex-1 text-xl font-extrabold text-gray-900">
                <Marked text={side.en} mark={side.mark} />
              </span>
              <SpeakButton parts={side.en} />
            </div>
            <div className="text-base text-gray-700">{side.uk}</div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-base font-semibold text-gray-800">{step.outro}</p>
    </div>
  )
}

// ---------- Слова до вправи: переклад відкривається дотиком ----------

function Words({ words }: { words?: { en: string; uk: string }[] }) {
  if (!words?.length) return null
  return (
    <details className="mt-3 text-base text-gray-800">
      <summary className="cursor-pointer font-bold text-sky-800">Переклад слів</summary>
      <ul className="mt-1 grid gap-0.5">
        {words.map(w => (
          <li key={w.en}>
            <b>{w.en}</b> — {w.uk}
          </li>
        ))}
      </ul>
    </details>
  )
}

// ---------- Вибір за змістом ситуації ----------

export function SituationMission({ step, onDone }: { step: SituationStep; onDone: Done }) {
  const [queue, setQueue] = useState(step.items)
  const [options, setOptions] = useState(() => shuffle(step.items[0].options))
  const [answered, setAnswered] = useState<string | null>(null)
  const [mistakes, setMistakes] = useState(0)

  const current = queue[0]
  const right = current.options[0]
  const correct = answered === right
  const english = !current.quote

  const choose = (option: string) => {
    if (answered) return
    setAnswered(option)
    if (option !== right) setMistakes(m => m + 1)
    else if (english) speak(right)
  }

  const next = () => {
    let rest = queue.slice(1)
    if (!correct) {
      // завдання з помилкою повертається трохи пізніше
      const at = Math.min(rest.length, 2)
      rest = [...rest.slice(0, at), current, ...rest.slice(at)]
    }
    if (rest.length === 0) return onDone(mistakes)
    setQueue(rest)
    setOptions(shuffle(rest[0].options))
    setAnswered(null)
  }

  const feedback: FeedbackState | null = answered
    ? { good: correct, text: correct ? current.good : current.explain, hero: step.hero }
    : null

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero} kicker="Вправа">
      <div className="rounded-2xl border-[3px] border-gray-900 bg-sky-50 p-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl" aria-hidden>
            {current.emoji}
          </span>
          {current.quote ? (
            <>
              <span className="flex-1 text-xl font-extrabold text-gray-900">{current.quote}</span>
              <SpeakButton parts={current.quote} />
            </>
          ) : (
            <p className="flex-1 text-lg font-semibold text-gray-900">{current.situation}</p>
          )}
        </div>
        <Words key={current.quote ?? current.situation} words={current.words} />
      </div>

      <div className="mt-4 grid gap-3">
        {options.map(option => {
          const style = !answered
            ? 'bg-white hover:bg-yellow-50'
            : option === right
              ? 'bg-emerald-200'
              : option === answered
                ? 'bg-rose-200'
                : 'bg-gray-100 opacity-60'
          return (
            <div key={option} className="flex items-center gap-2">
              <button
                disabled={!!answered}
                onClick={() => choose(option)}
                className={`${s.btn} flex-1 rounded-2xl px-4 py-3 text-left text-lg font-extrabold text-gray-900 ${style}`}
              >
                {option}
              </button>
              {english && <SpeakButton parts={option} />}
            </div>
          )
        })}
      </div>

      <Feedback feedback={feedback} />
      {answered && (
        <div className="mt-4 text-center">
          <NextButton onClick={next} />
        </div>
      )}
    </MissionFrame>
  )
}

// ---------- Власні речення й пояснення вибору ----------

const TOPICS_NEEDED = 2

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-base font-bold text-gray-900">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-base font-semibold text-rose-700">{hint}</span>}
    </label>
  )
}

export function WriteMission({ step, onDone }: { step: WriteStep; onDone: Done }) {
  const [picked, setPicked] = useState<string[]>([])
  const [texts, setTexts] = useState<Record<string, string>>({})
  const [reason, setReason] = useState('')
  const [checked, setChecked] = useState(false)

  const topics = picked.map(id => step.topics.find(t => t.id === id)!)
  const hints = topics.map(t => checkAboutMe(texts[t.id] ?? ''))
  const ready = picked.length === TOPICS_NEEDED && hints.every(h => !h) && reason.trim().length > 0
  const done = checked && ready

  const toggle = (id: string) => {
    setChecked(false)
    if (picked.includes(id)) setPicked(picked.filter(p => p !== id))
    else if (picked.length < TOPICS_NEEDED) setPicked([...picked, id])
  }

  const input = 'mt-1 w-full rounded-xl border-[3px] border-gray-900 bg-white px-3 py-2 text-lg text-gray-900'

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero} kicker="Вправа">
      <div className="flex flex-wrap gap-2">
        {step.topics.map(t => {
          const on = picked.includes(t.id)
          return (
            <button
              key={t.id}
              aria-pressed={on}
              disabled={!on && picked.length === TOPICS_NEEDED}
              onClick={() => toggle(t.id)}
              className={`rounded-full border-[3px] border-gray-900 px-4 py-2 text-base font-bold text-gray-900 disabled:opacity-40 ${on ? 'bg-yellow-300' : 'bg-white'}`}
            >
              {t.icon} {t.label}
            </button>
          )
        })}
      </div>

      <div className="mt-4 grid gap-4">
        {topics.map((t, k) => (
          <div key={t.id}>
            <Field label={t.label} hint={checked ? hints[k] : undefined}>
              <input
                value={texts[t.id] ?? ''}
                onChange={e => {
                  setChecked(false)
                  setTexts({ ...texts, [t.id]: e.target.value })
                }}
                placeholder="I … або We …"
                lang="en"
                autoComplete="off"
                autoCapitalize="sentences"
                spellCheck={false}
                className={input}
              />
            </Field>
            <Words words={t.words} />
          </div>
        ))}
        {picked.length === TOPICS_NEEDED && (
          <Field label="Поясни українською: я пишу саме так, бо…" hint={checked && !reason.trim() ? 'Допиши пояснення своїми словами.' : undefined}>
            <textarea
              value={reason}
              onChange={e => {
                setChecked(false)
                setReason(e.target.value)
              }}
              rows={2}
              className={input}
            />
          </Field>
        )}
      </div>

      {done && (
        <div className="mt-4 rounded-2xl border-[3px] border-gray-900 bg-emerald-100 p-4 text-base text-gray-900">
          <div className="font-black">Порівняй зі зразком</div>
          <div className="mt-1 text-lg font-extrabold">{step.sample.en}</div>
          <div>{step.sample.reason}</div>
        </div>
      )}

      <div className="mt-5 text-center">
        {done ? (
          <NextButton key="next" onClick={() => onDone(0)} />
        ) : (
          picked.length === TOPICS_NEEDED && (
            <button onClick={() => setChecked(true)} className={`${s.btn} rounded-2xl bg-yellow-300 px-6 py-3 text-lg font-black text-gray-900`}>
              Перевірити
            </button>
          )
        )}
      </div>
    </MissionFrame>
  )
}
