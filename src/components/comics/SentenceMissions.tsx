'use client'

import { useState, type FormEvent } from 'react'
import type { AboutStep, AudioStep, InputStep, SlotStep, TapErrorStep, ZapStep } from '../../data/comics'
import { shuffle } from '../../lib/tenses/check'
import { speak } from '../../lib/comics/speech'
import { Feedback, MissionFrame, NextButton, type FeedbackState } from './Mission'
import { fill, Gap } from './Missions'
import { SpeakButton } from './Panel'
import { useDragDrop } from './useDragDrop'
import s from './comic.module.css'

type Done = (mistakes: number) => void

function Counter({ at, total }: { at: number; total: number }) {
  return (
    <div className="mb-3 flex justify-center gap-1.5" aria-label={`${at} з ${total}`}>
      {Array.from({ length: total }, (_, k) => (
        <span key={k} className={`h-3 w-3 rounded-full border-2 border-gray-900 ${k < at ? 'bg-yellow-400' : 'bg-white'}`} />
      ))}
    </div>
  )
}

// Помилкове завдання повертається через два, щоб відповідь треба було пригадати
function requeue<T>(queue: T[], wrong: boolean): T[] {
  const rest = queue.slice(1)
  if (!wrong) return rest
  const at = Math.min(rest.length, 2)
  return [...rest.slice(0, at), queue[0], ...rest.slice(at)]
}

// ---------- Куди летить Бі? ----------

export function SlotMission({ step, onDone }: { step: SlotStep; onDone: Done }) {
  const [k, setK] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)
  const [shake, setShake] = useState(0)

  const current = step.items[k]
  const right = current.fill ? 'gap' : 'home'
  const sentence = fill(current.prompt, current.fill ?? '')

  const drop = (target: string) => {
    if (answered) return
    if (target === right) {
      setAnswered(true)
      setFeedback({ good: true, text: current.fill ? `${sentence} Бі на місці!` : `${sentence} Бі відпочиває!`, hero: step.hero })
      speak(sentence)
    } else {
      setMistakes(m => m + 1)
      setShake(x => x + 1)
      setFeedback({ good: false, text: current.explain })
    }
  }

  const { dragging, hover, handlers, style, target } = useDragDrop(drop)

  const next = () => {
    if (k + 1 >= step.items.length) return onDone(mistakes)
    setK(k + 1)
    setAnswered(false)
    setFeedback(null)
  }

  const [before, after] = current.prompt.split('___')

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero}>
      <Counter at={k + (answered ? 1 : 0)} total={step.items.length} />

      <div key={`${k}-${shake}`} className={`${shake ? s.shake : ''} flex items-center gap-3 rounded-2xl border-[3px] border-gray-900 bg-sky-50 p-4`}>
        {current.emoji && <span className="text-5xl">{current.emoji}</span>}
        <p className="flex-1 text-2xl font-extrabold leading-relaxed text-gray-900">
          {answered && !current.fill ? (
            sentence
          ) : (
            <>
              {before}
              {answered ? (
                <span className={`${s.pop} mx-1 inline-block rounded-md bg-yellow-300 px-1.5`}>{current.fill}</span>
              ) : (
                <button
                  ref={target('gap')}
                  onClick={() => drop('gap')}
                  aria-label="Пропуск"
                  className={`mx-1 inline-block h-10 min-w-16 rounded-lg border-[3px] border-dashed border-gray-900 align-middle transition-transform ${hover === 'gap' ? 'scale-110 bg-yellow-200' : 'bg-white'}`}
                />
              )}
              {after}
            </>
          )}
        </p>
        <SpeakButton parts={answered ? sentence : current.prompt} />
      </div>

      <div className="mt-5 flex items-stretch justify-between gap-3">
        <div className="flex flex-1 items-center justify-center">
          {!answered || current.fill === undefined ? (
            !answered && (
              <div
                {...handlers}
                style={style}
                className={`${s.btn} ${dragging ? '' : s.bounce} flex h-24 w-24 cursor-grab touch-none select-none flex-col items-center justify-center rounded-full bg-yellow-200 active:cursor-grabbing`}
              >
                <span className="text-5xl">{step.token.emoji}</span>
                <span className="text-xs font-black">{step.token.label}</span>
              </div>
            )
          ) : (
            <span className="text-sm font-bold text-gray-500">Бі в реченні ☝️</span>
          )}
        </div>
        <button
          ref={target('home')}
          disabled={answered}
          onClick={() => drop('home')}
          className={`${s.btn} flex min-h-28 flex-1 flex-col items-center justify-center rounded-2xl bg-amber-100 p-3 text-amber-900 transition-transform ${hover === 'home' ? 'scale-105' : ''}`}
        >
          <span className="text-4xl">{answered && !current.fill ? step.token.emoji : step.home.icon}</span>
          <span className="mt-1 text-center text-sm font-black">{step.home.label}</span>
        </button>
      </div>
      <p className="mt-2 text-center text-xs text-gray-400">Тягни Бі в пропуск або у вулик. Можна просто торкнутися.</p>

      <Feedback feedback={feedback} />
      {answered && (
        <div className="mt-4 text-center">
          <NextButton onClick={next} />
        </div>
      )}
    </MissionFrame>
  )
}

// ---------- Зірви плакат глючка ----------

function parsePoster(text: string) {
  const words = text.split(' ')
  return { words: words.map(w => w.replace(/\*/g, '')), wrong: words.findIndex(w => w.startsWith('*')) }
}

export function TapErrorMission({ step, onDone }: { step: TapErrorStep; onDone: Done }) {
  const [k, setK] = useState(0)
  const [torn, setTorn] = useState(false)
  const [missed, setMissed] = useState<number[]>([])
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)

  const current = step.items[k]
  const { words, wrong } = parsePoster(current.text)

  const tap = (idx: number) => {
    if (torn) return
    if (idx === wrong) {
      setTorn(true)
      setFeedback({ good: true, text: 'Плакат зірвано! Зайве слово — геть.', hero: step.hero })
      speak(current.fixed)
    } else {
      setMistakes(m => m + 1)
      setMissed(list => [...list, idx])
      setFeedback({ good: false, text: current.explain })
    }
  }

  const next = () => {
    if (k + 1 >= step.items.length) return onDone(mistakes)
    setK(k + 1)
    setTorn(false)
    setMissed([])
    setFeedback(null)
  }

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero}>
      <Counter at={k + (torn ? 1 : 0)} total={step.items.length} />

      <div key={k} className={`${s.pop} relative mx-auto max-w-md rotate-[-1.5deg] rounded-md border-[3px] border-gray-900 bg-amber-50 px-4 pb-6 pt-8 shadow-[5px_5px_0_#111]`}>
        <span className="absolute -top-3 left-6 h-6 w-16 rotate-[-8deg] bg-sky-200/80" />
        <span className="absolute -top-3 right-6 h-6 w-16 rotate-[6deg] bg-sky-200/80" />
        <span className="absolute -right-3 -top-4 text-4xl">👾</span>
        <p className="flex flex-wrap justify-center gap-x-1.5 gap-y-2 text-2xl font-black text-gray-900 sm:text-3xl">
          {words.map((word, idx) => (
            <button
              key={`${idx}-${missed.filter(m => m === idx).length}`}
              disabled={torn}
              onClick={() => tap(idx)}
              className={`rounded-lg px-1.5 py-0.5 ${
                torn && idx === wrong
                  ? `${s.melt} text-rose-600 line-through`
                  : missed.includes(idx)
                    ? `${s.shake} bg-gray-100 text-gray-500`
                    : 'hover:bg-yellow-200'
              }`}
            >
              {word}
            </button>
          ))}
        </p>
      </div>

      {torn && (
        <div className={`${s.pop} mt-5 flex items-center justify-center gap-2 rounded-2xl border-[3px] border-gray-900 bg-emerald-100 p-3`}>
          <span className="text-2xl">✅</span>
          <span className="text-xl font-extrabold text-gray-900">{current.fixed}</span>
          <SpeakButton parts={current.fixed} />
        </div>
      )}

      <Feedback feedback={feedback} />
      {torn && (
        <div className="mt-4 text-center">
          <NextButton onClick={next} />
        </div>
      )}
    </MissionFrame>
  )
}

// ---------- Скажи про себе ----------

export function AboutMission({ step, onDone }: { step: AboutStep; onDone: Done }) {
  const [k, setK] = useState(0)
  const [choice, setChoice] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [sentences, setSentences] = useState<string[]>([])
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)
  const [shake, setShake] = useState(0)

  const finished = k >= step.rows.length
  const row = step.rows[Math.min(k, step.rows.length - 1)]
  const prompt = choice ? row.prompt.replace('{}', choice) : ''
  const sentence = fill(prompt, row.bee ? step.beeWord : '')

  const decide = (withBee: boolean) => {
    if (ready) return
    if (withBee === row.bee) {
      setReady(true)
      setFeedback({ good: true, text: row.bee ? 'Так! Тут немає дії — Бі потрібна.' : 'Так! Тут є дія — Бі відпочиває.', hero: step.hero })
      speak(sentence)
    } else {
      setMistakes(m => m + 1)
      setShake(x => x + 1)
      setFeedback({ good: false, text: row.explain })
    }
  }

  const next = () => {
    setSentences([...sentences, sentence])
    setK(k + 1)
    setChoice(null)
    setReady(false)
    setFeedback(null)
  }

  if (finished) {
    return (
      <MissionFrame title={step.title} hero={step.hero}>
        <div className={`${s.panel} ${s.halftone} bg-gradient-to-br from-yellow-200 to-pink-200 p-5`}>
          <div className="relative text-center text-sm font-black uppercase tracking-widest text-gray-700">Мій комікс</div>
          <div className="relative mt-3 flex flex-col gap-3">
            {sentences.map(line => (
              <div key={line} className={`${s.bubble} flex items-center gap-2 self-start px-4 py-2`}>
                <span className="text-xl font-extrabold text-gray-900">{line}</span>
                <SpeakButton parts={line} />
              </div>
            ))}
          </div>
          <div className="relative mt-4 text-center text-6xl">🧒</div>
        </div>
        <div className="mt-4 flex justify-center gap-3">
          <button onClick={() => speak(sentences.join(' '))} className={`${s.btn} rounded-2xl bg-white px-5 py-3 text-lg font-black`}>
            🔊 Усе разом
          </button>
          <NextButton onClick={() => onDone(mistakes)} />
        </div>
      </MissionFrame>
    )
  }

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero}>
      <Counter at={k} total={step.rows.length} />
      <div className="mb-3 text-center text-lg font-black text-gray-900">{row.ask}</div>
      <div className="grid grid-cols-3 gap-2">
        {row.choices.map(c => (
          <button
            key={c.en}
            disabled={ready}
            onClick={() => {
              setChoice(c.en)
              setFeedback(null)
              speak(c.en)
            }}
            className={`${s.btn} flex flex-col items-center rounded-2xl p-2 ${choice === c.en ? 'bg-yellow-200' : 'bg-white hover:bg-yellow-50'}`}
          >
            <span className="text-4xl">{c.emoji}</span>
            <span className="text-sm font-black text-gray-900">{c.en}</span>
          </button>
        ))}
      </div>

      {choice && (
        <>
          <div key={`${k}-${shake}`} className={`${shake ? s.shake : s.pop} mt-5 flex items-center gap-3 rounded-2xl border-[3px] border-gray-900 bg-sky-50 p-4`}>
            <p className="flex-1 text-2xl font-extrabold text-gray-900">
              {ready ? row.bee ? <Gap prompt={prompt} answer={step.beeWord} /> : sentence : <Gap prompt={prompt} />}
            </p>
            {ready && <SpeakButton parts={sentence} />}
          </div>
          {!ready && (
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button onClick={() => decide(true)} className={`${s.btn} rounded-2xl bg-yellow-200 px-4 py-3 text-xl font-black text-gray-900`}>
                🐝 {step.beeWord}
              </button>
              <button onClick={() => decide(false)} className={`${s.btn} rounded-2xl bg-amber-100 px-4 py-3 text-xl font-black text-gray-900`}>
                🍯 Без Бі
              </button>
            </div>
          )}
        </>
      )}

      <Feedback feedback={feedback} />
      {ready && (
        <div className="mt-4 text-center">
          <NextButton onClick={next} />
        </div>
      )}
    </MissionFrame>
  )
}

// ---------- Тир: влучи блискавкою ----------

export function ZapMission({ step, onDone }: { step: ZapStep; onDone: Done }) {
  const [r, setR] = useState(0)
  const [hit, setHit] = useState<number[]>([])
  const [missed, setMissed] = useState<Record<number, number>>({})
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)

  const round = step.rounds[r]
  const targets = round.filter(line => line.form).length
  const cleared = hit.length === targets

  const zap = (idx: number) => {
    const line = round[idx]
    if (hit.includes(idx) || cleared) return
    const who = line.subject.toLowerCase() === line.who ? `«${line.subject}»` : `${line.subject} = ${line.who}`
    if (line.form) {
      setHit([...hit, idx])
      setFeedback({ good: true, text: `⚡ ${who} → ${line.form}!`, hero: step.hero })
      speak(`${line.subject} ${line.form} ${line.rest}`)
    } else {
      setMistakes(m => m + 1)
      setMissed(m => ({ ...m, [idx]: (m[idx] ?? 0) + 1 }))
      setFeedback({ good: false, text: `${who}: блискавка відскакує — S не потрібна!` })
    }
  }

  const next = () => {
    if (r + 1 >= step.rounds.length) return onDone(mistakes)
    setR(r + 1)
    setHit([])
    setMissed({})
    setFeedback(null)
  }

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero}>
      <div className="mb-3 flex items-center justify-between text-lg font-black">
        <span className="text-gray-700">
          Раунд {r + 1} / {step.rounds.length}
        </span>
        <span className="text-amber-600">
          ⚡ {hit.length} / {targets}
        </span>
      </div>

      <div key={r} className="grid gap-2">
        {round.map((line, idx) => {
          const isHit = hit.includes(idx)
          return (
            <div
              key={idx}
              className={`${s.pop} flex items-center gap-2 rounded-2xl border-[3px] border-gray-900 px-3 py-2 ${isHit ? 'bg-yellow-100' : 'bg-white'}`}
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              <p className="flex-1 text-xl font-extrabold text-gray-900">
                {line.subject}{' '}
                <button
                  key={missed[idx] ?? 0}
                  disabled={isHit || cleared}
                  onClick={() => zap(idx)}
                  className={`${s.btn} rounded-lg px-2 py-0.5 ${isHit ? `${s.pop} bg-yellow-300` : missed[idx] ? `${s.shake} bg-gray-100` : 'bg-sky-100 hover:bg-yellow-200'}`}
                >
                  {isHit ? `⚡${line.form}` : line.verb}
                </button>{' '}
                {line.rest}
              </p>
              <SpeakButton parts={`${line.subject} ${isHit ? line.form : line.verb} ${line.rest}`} />
            </div>
          )
        })}
      </div>

      <Feedback feedback={feedback} />
      {cleared && (
        <div className="mt-4 text-center">
          <NextButton onClick={next}>{r + 1 < step.rounds.length ? 'Наступний раунд ▶' : 'Далі ▶'}</NextButton>
        </div>
      )}
    </MissionFrame>
  )
}

// ---------- Впиши форму ----------

const normalize = (text: string) => text.trim().toLowerCase().replace(/\s+/g, ' ')

export function InputMission({ step, onDone }: { step: InputStep; onDone: Done }) {
  const [queue, setQueue] = useState(step.items)
  const [value, setValue] = useState('')
  const [result, setResult] = useState<'right' | 'wrong' | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const [round, setRound] = useState(0)

  const current = queue[0]
  const sentence = fill(current.prompt, current.answer)

  const check = (e: FormEvent) => {
    e.preventDefault()
    if (result || !value.trim()) return
    if (normalize(value) === normalize(current.answer)) {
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

  const feedback: FeedbackState | null =
    result === 'right'
      ? { good: true, text: `Викувано! ${current.explain}`, hero: step.hero }
      : result === 'wrong'
        ? { good: false, text: `${current.explain} Правильно: ${current.answer}` }
        : null

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero}>
      <div className="mb-3 text-center text-sm font-bold text-gray-500">
        Викувано: {step.items.length - queue.length} / {step.items.length}
      </div>
      <div className="flex items-center gap-3 rounded-2xl border-[3px] border-gray-900 bg-orange-50 p-4">
        {current.emoji && <span className="text-5xl">{current.emoji}</span>}
        <p className="flex-1 text-xl font-extrabold text-gray-900 sm:text-2xl">
          <Gap prompt={current.prompt} answer={result ? current.answer : undefined} />
        </p>
        <SpeakButton parts={result ? sentence : current.prompt} />
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 text-lg font-black text-gray-900">
        <span className="text-3xl">⚒️</span>
        <span className="rounded-lg border-[3px] border-gray-900 bg-stone-200 px-3 py-1">{current.base}</span>
        <span>→ ?</span>
      </div>

      <form onSubmit={check} className="mt-4 flex gap-2">
        <input
          key={round}
          autoFocus
          value={value}
          onChange={e => setValue(e.target.value)}
          disabled={!!result}
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Форма дієслова"
          placeholder="впиши слово"
          className={`min-w-0 flex-1 rounded-2xl border-[3px] border-gray-900 px-4 py-3 text-xl font-black outline-none focus:bg-yellow-50 ${
            result === 'right' ? 'bg-emerald-100' : result === 'wrong' ? 'bg-rose-100 line-through' : 'bg-white'
          }`}
        />
        {!result && (
          <button type="submit" className={`${s.btn} rounded-2xl bg-orange-300 px-4 py-3 text-lg font-black text-gray-900`}>
            🔨 Кувати
          </button>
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

// ---------- Аудіодетектив ----------

type AudioItem = AudioStep['items'][number]

const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window

export function AudioMission({ step, onDone }: { step: AudioStep; onDone: Done }) {
  const [queue, setQueue] = useState<AudioItem[]>(step.items)
  const [order, setOrder] = useState(() => shuffle([step.items[0].right, step.items[0].wrong]))
  const [heard, setHeard] = useState<number[]>([])
  const [picked, setPicked] = useState<number | null>(null)
  const [mistakes, setMistakes] = useState(0)
  // без синтезу мовлення показуємо текст одразу, інакше вправу не пройти
  const [voice] = useState(canSpeak)

  const current = queue[0]
  const answered = picked !== null
  const correct = answered && order[picked] === current.right
  const canPick = !voice || heard.length === 2

  const listen = (idx: number) => {
    speak(order[idx])
    setHeard(list => (list.includes(idx) ? list : [...list, idx]))
  }

  const pick = (idx: number) => {
    if (answered || !canPick) return
    setPicked(idx)
    if (order[idx] === current.right) speak(current.right)
    else setMistakes(m => m + 1)
  }

  const next = () => {
    const rest = requeue(queue, !correct)
    if (rest.length === 0) return onDone(mistakes)
    setQueue(rest)
    setOrder(shuffle([rest[0].right, rest[0].wrong]))
    setHeard([])
    setPicked(null)
  }

  const feedback: FeedbackState | null = answered
    ? correct
      ? { good: true, text: `Чуйне вухо! ${current.explain}`, hero: step.hero }
      : { good: false, text: `Ха! Правильно: «${current.right}». ${current.explain}` }
    : null

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero}>
      <div className="mb-3 text-center text-sm font-bold text-gray-500">
        Розкрито: {step.items.length - queue.length} / {step.items.length}
      </div>
      <div className={`${s.panel} ${s.halftone} flex justify-center bg-gradient-to-b from-indigo-200 to-violet-300 py-4`}>
        <span className="relative text-8xl">{current.emoji}</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {order.map((text, idx) => {
          const isRight = text === current.right
          const tone = !answered
            ? 'bg-white'
            : isRight
              ? 'bg-emerald-100'
              : idx === picked
                ? 'bg-rose-100'
                : 'bg-gray-100'
          return (
            <div key={text} className={`${s.btn} flex flex-col items-center gap-2 rounded-2xl p-3 ${tone}`}>
              <div className="text-sm font-black uppercase tracking-widest text-gray-500">Варіант {idx === 0 ? 'A' : 'B'}</div>
              <button
                onClick={() => listen(idx)}
                aria-label={`Послухати варіант ${idx === 0 ? 'A' : 'B'}`}
                className={`flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-gray-900 text-3xl ${heard.includes(idx) ? 'bg-sky-100' : `${s.bounce} bg-yellow-200`}`}
              >
                🔊
              </button>
              {(answered || !voice) && (
                <div className={`text-center text-base font-extrabold ${answered && !isRight ? 'text-gray-500 line-through' : 'text-gray-900'}`}>{text}</div>
              )}
              {!answered && (
                <button
                  disabled={!canPick}
                  onClick={() => pick(idx)}
                  className="w-full rounded-xl border-2 border-gray-900 bg-yellow-300 px-2 py-2 text-sm font-black text-gray-900 disabled:opacity-40"
                >
                  Це правильно ✔
                </button>
              )}
            </div>
          )
        })}
      </div>
      {!canPick && <p className="mt-2 text-center text-xs text-gray-400">Спершу послухай обидва варіанти.</p>}

      <Feedback feedback={feedback} />
      {answered && (
        <div className="mt-4 text-center">
          <NextButton onClick={next} />
        </div>
      )}
    </MissionFrame>
  )
}
