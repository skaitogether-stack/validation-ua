'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import { HEROES, type ContrastStep, type InputStep, type MeetStep, type SituationStep, type WriteStep } from '../../data/comics'
import { shuffle } from '../../lib/tenses/check'
import { speak } from '../../lib/comics/speech'
import { checkSentence } from '../../lib/comics/writing'
import { Feedback, MissionFrame, NextButton, type FeedbackState } from './Mission'
import { HeroAvatar, Marked, SpeakButton } from './Panel'
import s from './comic.module.css'

// Кроки епізодів: знайомство, контраст, вибір за ситуацією, форма дієслова, власні речення.
// Обґрунтування — .claude/skills/explain-for-teens

type Done = (mistakes: number) => void

// Завдання з помилкою повертається трохи пізніше
function requeue<T>(queue: T[], wrong: boolean): T[] {
  const rest = queue.slice(1)
  if (!wrong) return rest
  const at = Math.min(rest.length, 2)
  return [...rest.slice(0, at), queue[0], ...rest.slice(at)]
}

// ---------- Знайомство з героями ----------

export function MeetCard({ step }: { step: MeetStep }) {
  return (
    <div className={`${s.panel} bg-white p-4 sm:p-5`}>
      <h2 className="text-2xl font-black text-gray-900">{step.title}</h2>
      <div className="mt-4 grid gap-3">
        {step.heroes.map(id => (
          <div key={id} className={`flex items-center gap-4 rounded-2xl border-[3px] border-gray-900 p-3 ${HEROES[id].bg}`}>
            <HeroAvatar id={id} />
            <div>
              <div className="text-lg font-black text-gray-900">{HEROES[id].name}</div>
              <div className="text-base text-gray-800">{HEROES[id].bio}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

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
      {step.outro.map(line => (
        <p key={line} className="mt-3 text-base font-semibold text-gray-800">
          {line}
        </p>
      ))}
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
    const rest = requeue(queue, !correct)
    if (rest.length === 0) return onDone(mistakes)
    setQueue(rest)
    setOptions(shuffle(rest[0].options))
    setAnswered(null)
  }

  const feedback: FeedbackState | null = answered
    ? { good: correct, text: correct ? current.good : current.explain, hero: step.hero }
    : null

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero}>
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

// ---------- Вписати форму дієслова ----------

const normalize = (text: string) => text.trim().toLowerCase()

export function InputMission({ step, onDone }: { step: InputStep; onDone: Done }) {
  const [queue, setQueue] = useState(step.items)
  const [value, setValue] = useState('')
  const [result, setResult] = useState<'right' | 'wrong' | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const [round, setRound] = useState(0)

  const current = queue[0]
  const [before, after] = current.prompt.split('___')
  const sentence = `${before}${current.answer}${after}`

  const check = (e: FormEvent) => {
    e.preventDefault()
    if (result || !value.trim()) return
    if (normalize(value) === current.answer) {
      setResult('right')
      speak(sentence)
    } else {
      setResult('wrong')
      setMistakes(m => m + 1)
    }
  }

  const next = () => {
    const rest = requeue(queue, result === 'wrong')
    if (rest.length === 0) return onDone(mistakes)
    setQueue(rest)
    setValue('')
    setResult(null)
    setRound(x => x + 1)
  }

  const feedback: FeedbackState | null = result
    ? { good: result === 'right', text: result === 'right' ? `Так. ${sentence}` : `${current.explain} Правильно: ${current.answer}.`, hero: step.hero }
    : null

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero}>
      <div className="rounded-2xl border-[3px] border-gray-900 bg-sky-50 p-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl" aria-hidden>
            {current.emoji}
          </span>
          <p className="flex-1 text-xl font-extrabold text-gray-900">
            {before}
            {result ? <mark className="rounded-sm bg-yellow-300 text-gray-900">{current.answer}</mark> : <span className="inline-block min-w-14 border-b-4 border-gray-900">&nbsp;</span>}
            {after}
          </p>
          {result && <SpeakButton parts={sentence} />}
        </div>
        <p className="mt-2 text-base text-gray-700">{current.uk}</p>
      </div>

      <form onSubmit={check} className="mt-4">
        <label className="block text-base font-bold text-gray-900">
          Дієслово: <span className="rounded-md bg-gray-100 px-2 py-0.5 text-lg font-black">{current.base}</span>
          <input
            key={round}
            autoFocus
            value={value}
            onChange={e => setValue(e.target.value)}
            disabled={!!result}
            lang="en"
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder="впиши потрібну форму"
            className={`mt-2 w-full rounded-xl border-[3px] border-gray-900 px-3 py-2 text-lg font-bold ${
              result === 'right' ? 'bg-emerald-100' : result === 'wrong' ? 'bg-rose-100' : 'bg-white'
            }`}
          />
        </label>
        {!result && (
          <div className="mt-4 text-center">
            <button type="submit" className={`${s.btn} rounded-2xl bg-yellow-300 px-6 py-3 text-lg font-black text-gray-900`}>
              Перевірити
            </button>
          </div>
        )}
      </form>

      <Feedback feedback={feedback} />
      {result && (
        <div className="mt-4 text-center">
          <NextButton onClick={next} />
        </div>
      )}
    </MissionFrame>
  )
}

// ---------- Власні речення й пояснення вибору ----------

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
  // якщо потрібні всі теми, вибору немає
  const fixed = step.pick === step.topics.length
  const [picked, setPicked] = useState<string[]>(() => (fixed ? step.topics.map(t => t.id) : []))
  const [texts, setTexts] = useState<Record<string, string>>({})
  const [reason, setReason] = useState('')
  const [checked, setChecked] = useState(false)
  const [kept, setKept] = useState(false)

  const topics = picked.map(id => step.topics.find(t => t.id === id)!)
  const hints = topics.map(t => checkSentence(texts[t.id] ?? '', t.check))
  const chosen = picked.length === step.pick
  const filled = chosen && topics.every(t => texts[t.id]?.trim()) && reason.trim().length > 0
  // підказки приблизні, тому після перевірки учень може лишити своє речення
  const done = checked && filled && (kept || hints.every(h => !h))

  const edited = () => {
    setChecked(false)
    setKept(false)
  }

  const toggle = (id: string) => {
    edited()
    if (picked.includes(id)) setPicked(picked.filter(p => p !== id))
    else if (picked.length < step.pick) setPicked([...picked, id])
  }

  const input = 'mt-1 w-full rounded-xl border-[3px] border-gray-900 bg-white px-3 py-2 text-lg text-gray-900'

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero}>
      {!fixed && (
        <div className="flex flex-wrap gap-2">
          {step.topics.map(t => {
            const on = picked.includes(t.id)
            return (
              <button
                key={t.id}
                aria-pressed={on}
                disabled={!on && chosen}
                onClick={() => toggle(t.id)}
                className={`rounded-full border-[3px] border-gray-900 px-4 py-2 text-base font-bold text-gray-900 disabled:opacity-40 ${on ? 'bg-yellow-300' : 'bg-white'}`}
              >
                {t.icon} {t.label}
              </button>
            )
          })}
        </div>
      )}

      <div className="mt-4 grid gap-4">
        {topics.map((t, k) => (
          <div key={t.id}>
            <Field label={t.label} hint={checked ? hints[k] : undefined}>
              <input
                value={texts[t.id] ?? ''}
                onChange={e => {
                  edited()
                  setTexts({ ...texts, [t.id]: e.target.value })
                }}
                placeholder={t.start}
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
        {chosen && (
          <Field label="Поясни українською: я пишу саме так, бо…" hint={checked && !reason.trim() ? 'Допиши пояснення своїми словами.' : undefined}>
            <textarea
              value={reason}
              onChange={e => {
                edited()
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
          chosen && (
            <div className="flex flex-wrap justify-center gap-3">
              <button onClick={() => setChecked(true)} className={`${s.btn} rounded-2xl bg-yellow-300 px-6 py-3 text-lg font-black text-gray-900`}>
                Перевірити
              </button>
              {checked && filled && (
                <button onClick={() => setKept(true)} className={`${s.btn} rounded-2xl bg-white px-6 py-3 text-lg font-black text-gray-900`}>
                  Лишити як є
                </button>
              )}
            </div>
          )
        )}
      </div>
    </MissionFrame>
  )
}
