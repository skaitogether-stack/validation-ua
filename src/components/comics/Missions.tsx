'use client'

import { useEffect, useRef, useState } from 'react'
import { HEROES, type CatchStep, type FindStep, type MeetStep, type PickStep, type PowerStep, type QuizStep } from '../../data/comics'
import { shuffle } from '../../lib/tenses/check'
import { speak } from '../../lib/comics/speech'
import { Feedback, MissionFrame, NextButton, type FeedbackState } from './Mission'
import { BG, HeroAvatar, SpeakButton } from './Panel'
import s from './comic.module.css'

type Done = (mistakes: number) => void

// ---------- Знайди • • • ----------

export function FindMission({ step, onDone }: { step: FindStep; onDone: Done }) {
  const [found, setFound] = useState<number[]>([])
  const all = found.length === step.scenes.length

  return (
    <MissionFrame title={step.title} voice={step.voice} hero="tim">
      <div className="grid grid-cols-2 gap-3">
        {step.scenes.map((scene, k) => {
          const isFound = found.includes(k)
          return (
            <div key={k} className={`${s.panel} ${s.halftone} ${BG[scene.bg]} relative aspect-[4/3] !shadow-[3px_3px_0_#111]`}>
              <span className="absolute inset-0 flex items-center justify-center text-6xl">{scene.emoji}</span>
              <button
                aria-label="Три точки"
                onClick={() => {
                  if (!isFound) setFound([...found, k])
                  speak(scene.en)
                }}
                style={{ left: `${scene.x}%`, top: `${scene.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-2 py-1 text-xl font-black ${
                  isFound ? `${s.dots} bg-white/80` : 'text-sky-700/35 hover:text-sky-700/60'
                }`}
              >
                • • •
              </button>
              {isFound && (
                <div className={`${s.pop} absolute bottom-1 left-1 right-1 rounded-md border-2 border-gray-900 bg-white px-1 text-center text-xs font-bold text-gray-900 sm:text-sm`}>
                  {scene.en}
                </div>
              )}
            </div>
          )
        })}
      </div>
      <div className="mt-3 text-center text-lg font-black text-sky-700">
        Знайдено: {found.length} / {step.scenes.length}
      </div>
      {all && (
        <div className="mt-3 text-center">
          <NextButton onClick={() => onDone(0)} />
        </div>
      )}
    </MissionFrame>
  )
}

// ---------- Знайомство з героями ----------

export function MeetMission({ step, onDone }: { step: MeetStep; onDone: Done }) {
  const [open, setOpen] = useState<string[]>([])
  return (
    <MissionFrame title={step.title} voice="Торкнись кожного героя, щоб дізнатися його суперсилу." hero="tim">
      <div className="grid grid-cols-2 gap-3">
        {step.heroes.map(id => {
          const hero = HEROES[id]
          const isOpen = open.includes(id)
          return (
            <button
              key={id}
              onClick={() => {
                if (!isOpen) setOpen([...open, id])
                speak(hero.catchphrase)
              }}
              className={`${s.btn} flex flex-col items-center rounded-2xl p-3 text-center ${isOpen ? hero.bg : 'bg-white hover:bg-gray-50'}`}
            >
              <HeroAvatar id={id} />
              <div className="mt-2 text-lg font-black text-gray-900">{hero.name}</div>
              {isOpen ? (
                <div className={s.pop}>
                  <div className={`mt-1 text-sm font-extrabold ${hero.text}`}>«{hero.catchphrase}»</div>
                  <div className="mt-1 text-xs text-gray-700">{hero.power}</div>
                </div>
              ) : (
                <div className="mt-1 text-2xl">❓</div>
              )}
            </button>
          )
        })}
      </div>
      {open.length === step.heroes.length && (
        <div className="mt-4 text-center">
          <NextButton onClick={() => onDone(0)} />
        </div>
      )}
    </MissionFrame>
  )
}

// ---------- Суперсила (правило) ----------

export function PowerCard({ step, onDone }: { step: PowerStep; onDone: () => void }) {
  const hero = HEROES[step.hero]
  return (
    <div className={`${s.panel} ${hero.bg} p-5`}>
      <div className="flex items-center gap-4">
        <HeroAvatar id={step.hero} size="lg" />
        <div>
          <div className="text-xs font-black uppercase tracking-widest text-gray-700">Суперсила</div>
          <div className="text-2xl font-black text-gray-900">{step.title}</div>
        </div>
      </div>
      <div className="mt-4 grid gap-2">
        {step.lines.map(line => (
          <div key={line.text} className="flex items-center gap-3 rounded-xl border-[3px] border-gray-900 bg-white px-3 py-2">
            <span className="text-3xl">{line.icon}</span>
            <span className="text-base font-bold text-gray-900">{line.text}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-2">
        {step.examples.map(ex => (
          <div key={ex.en} className="flex items-center gap-2">
            <SpeakButton parts={ex.en} />
            <span className="text-lg font-extrabold text-gray-900">{ex.en}</span>
            <span className="text-sm text-gray-600">— {ex.ua}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 text-center">
        <NextButton onClick={onDone}>Зрозуміло! ▶</NextButton>
      </div>
    </div>
  )
}

// ---------- Розморозь мешканця ----------

export function PickMission({ step, onDone }: { step: PickStep; onDone: Done }) {
  const [queue, setQueue] = useState(step.items)
  const [options, setOptions] = useState(() => shuffle(step.items[0].options))
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)
  const [state, setState] = useState<'ask' | 'thawed'>('ask')
  const [shake, setShake] = useState(0)
  const [freed, setFreed] = useState<string[]>([])

  const current = queue[0]

  const choose = (option: string) => {
    if (state !== 'ask') return
    if (option === current.options[0]) {
      setState('thawed')
      setFreed([...freed, current.emoji])
      setFeedback({ good: true, text: `Лід розтанув! ${option}` })
      speak(option)
    } else {
      setMistakes(m => m + 1)
      setShake(k => k + 1)
      setFeedback({ good: false, text: current.explain })
    }
  }

  const next = () => {
    const rest = queue.slice(1)
    if (rest.length === 0) return onDone(mistakes)
    setQueue(rest)
    setOptions(shuffle(rest[0].options))
    setState('ask')
    setFeedback(null)
  }

  return (
    <MissionFrame title={step.title} voice={step.voice} hero="tim">
      <div className="mb-3 flex justify-center gap-2 text-3xl">
        {step.items.map(item => (
          <span key={item.emoji} className={freed.includes(item.emoji) ? '' : 'opacity-30 grayscale'}>
            {item.emoji}
          </span>
        ))}
      </div>
      <div className={`${s.panel} ${s.halftone} ${state === 'thawed' ? BG.sunrise : BG.frozen} flex flex-col items-center p-4`}>
        <div className="relative my-2" key={`${current.emoji}-${shake}`}>
          <div className={state === 'thawed' ? s.pop : `${s.frozen} ${shake ? s.shake : ''}`}>
            <span className="text-8xl">{current.emoji}</span>
          </div>
          {state === 'ask' && (
            <>
              <span className={s.ice} />
              <span className="absolute -right-3 -top-3 text-3xl">❄️</span>
            </>
          )}
          {state === 'thawed' && <span className={`${s.dots} absolute -top-7 left-0 right-0 text-center text-xl font-black`}>• • •</span>}
        </div>
        <div className="rounded-md border-2 border-gray-900 bg-white px-2 text-sm font-bold">{current.name}</div>
      </div>

      <div className="mt-4 grid gap-3">
        {options.map(option => {
          const right = option === current.options[0]
          const style =
            state === 'thawed' ? (right ? 'bg-emerald-100' : 'bg-gray-100 opacity-50') : 'bg-white hover:bg-sky-50'
          return (
            <div key={option} className="flex items-center gap-2">
              <button
                disabled={state !== 'ask'}
                onClick={() => choose(option)}
                className={`${s.btn} flex-1 rounded-2xl px-4 py-3 text-left text-lg font-extrabold text-gray-900 ${style}`}
              >
                💬 {option}
              </button>
              <SpeakButton parts={option} />
            </div>
          )
        })}
      </div>

      <Feedback feedback={feedback} />
      {state === 'thawed' && (
        <div className="mt-4 text-center">
          <NextButton onClick={next} />
        </div>
      )}
    </MissionFrame>
  )
}

// ---------- Питання з пропуском і бій з босом ----------

export function Gap({ prompt, answer }: { prompt: string; answer?: string }) {
  const parts = prompt.split('___')
  return (
    <span>
      {parts.map((part, k) => (
        <span key={k}>
          {part}
          {k < parts.length - 1 &&
            (answer ? (
              <span className="mx-1 rounded-md bg-yellow-200 px-1.5">{answer}</span>
            ) : (
              <span className="mx-1 inline-block min-w-14 border-b-4 border-gray-900 align-baseline">&nbsp;</span>
            ))}
        </span>
      ))}
    </span>
  )
}

// Речення з заповненим пропуском; порожня відповідь просто прибирає пропуск
export const fill = (prompt: string, answer: string) =>
  prompt
    .replace('___', answer)
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?])/g, '$1')
    .trim()

export function QuizMission({ step, onDone }: { step: QuizStep; onDone: Done }) {
  const [queue, setQueue] = useState(step.items)
  const [options, setOptions] = useState(() => shuffle(step.items[0].options))
  const [answered, setAnswered] = useState<string | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const [hits, setHits] = useState(0)
  const [hitKey, setHitKey] = useState(0)

  const current = queue[0]
  const right = current.options[0]
  const correct = answered === right

  const choose = (option: string) => {
    if (answered) return
    setAnswered(option)
    if (option === right) {
      setHits(h => h + 1)
      setHitKey(k => k + 1)
      speak(fill(current.prompt, right))
    } else {
      setMistakes(m => m + 1)
    }
  }

  const next = () => {
    let rest = queue.slice(1)
    if (!correct) {
      const at = Math.min(rest.length, 2)
      rest = [...rest.slice(0, at), current, ...rest.slice(at)]
    }
    if (rest.length === 0) return onDone(mistakes)
    setQueue(rest)
    setOptions(shuffle(rest[0].options))
    setAnswered(null)
  }

  const total = step.items.length
  const feedback: FeedbackState | null = answered
    ? correct
      ? { good: true, text: step.boss ? `Влучив! ${current.explain}` : `Так! ${current.explain}`, hero: step.hero }
      : { good: false, text: `${current.explain} Правильно: ${right}` }
    : null

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero}>
      {step.boss && (
        <div className="mb-4 flex items-center gap-3 rounded-2xl border-[3px] border-gray-900 bg-fuchsia-50 p-3">
          <div key={hitKey} className={hitKey ? s.shake : s.bounce}>
            <HeroAvatar id={step.boss} />
          </div>
          <div className="flex-1">
            <div className="text-sm font-black text-fuchsia-900">{step.bossName ?? HEROES[step.boss].name}</div>
            <div className="mt-1 h-4 overflow-hidden rounded-full border-2 border-gray-900 bg-white">
              <div className="h-full bg-fuchsia-500 transition-all duration-500" style={{ width: `${((total - hits) / total) * 100}%` }} />
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3 rounded-2xl border-[3px] border-gray-900 bg-sky-50 p-4">
        {current.emoji && <span className="text-5xl">{current.emoji}</span>}
        <p className="flex-1 text-xl font-extrabold text-gray-900 sm:text-2xl">
          <Gap prompt={current.prompt} answer={answered ? right : undefined} />
        </p>
        <SpeakButton parts={answered ? fill(current.prompt, right) : current.prompt} />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {options.map(option => {
          const style = !answered
            ? 'bg-white hover:bg-yellow-50'
            : option === right
              ? 'bg-emerald-200'
              : option === answered
                ? 'bg-rose-200'
                : 'bg-gray-100 opacity-50'
          return (
            <button
              key={option}
              disabled={!!answered}
              onClick={() => choose(option)}
              className={`${s.btn} rounded-2xl px-4 py-3 text-xl font-black text-gray-900 ${style}`}
            >
              {option}
            </button>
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

// ---------- Ловилка слів-підказок ----------

interface Falling {
  id: number
  text: string
  good: boolean
  x: number
  duration: number
}

export function CatchMission({ step, onDone }: { step: CatchStep; onDone: Done }) {
  const [phase, setPhase] = useState<'ready' | 'play' | 'over'>('ready')
  const [words, setWords] = useState<Falling[]>([])
  const [caught, setCaught] = useState<string[]>([])
  const [mistakes, setMistakes] = useState(0)
  const [timeLeft, setTimeLeft] = useState(step.seconds)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)
  const nextId = useRef(0)

  useEffect(() => {
    if (phase !== 'play') return
    const spawn = setInterval(() => {
      const good = Math.random() < 0.6
      const pool = good ? step.good : step.bad
      const id = nextId.current++
      setWords(w => [
        ...w,
        { id, good, text: pool[Math.floor(Math.random() * pool.length)], x: 5 + Math.random() * 65, duration: 5 + Math.random() * 1.5 }
      ])
    }, 1000)
    const tick = setInterval(() => setTimeLeft(t => t - 1), 1000)
    return () => {
      clearInterval(spawn)
      clearInterval(tick)
    }
  }, [phase, step.good, step.bad])

  const finished = phase === 'play' && (caught.length >= step.goal || timeLeft <= 0)
  if (finished) {
    // кінець гри визначаємо під час рендеру — без зайвого ефекту
    setPhase('over')
    setWords([])
  }

  const tap = (word: Falling) => {
    setWords(w => w.filter(x => x.id !== word.id))
    if (word.good) {
      setCaught(c => [...c, word.text])
      setFeedback({ good: true, text: `${word.text} — це звичка • • •`, hero: 'spark' })
      speak(word.text)
    } else {
      setMistakes(m => m + 1)
      setFeedback({ good: false, text: `«${word.text}» — ${step.wrong}` })
    }
  }

  const start = () => {
    setCaught([])
    setMistakes(0)
    setTimeLeft(step.seconds)
    setFeedback(null)
    setPhase('play')
  }

  const won = caught.length >= step.goal

  return (
    <MissionFrame title={step.title} voice={step.voice} hero="spark">
      <div className="mb-2 flex items-center justify-between text-lg font-black">
        <span className="text-sky-700">
          🥅 {caught.length} / {step.goal}
        </span>
        <span className={timeLeft <= 10 ? 'text-rose-600' : 'text-gray-700'}>⏱ {Math.max(0, timeLeft)} с</span>
      </div>

      <div className={`${s.panel} ${s.halftone} ${BG.sky} relative h-[340px] select-none`}>
        {phase === 'ready' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
            <div className="text-6xl">🥅</div>
            <div className="text-base font-bold text-gray-900">
              Торкайся слів звичок: <b>always, every day…</b>
              <br />
              Не чіпай: <b>now, Look!…</b>
            </div>
            <NextButton onClick={start}>Старт! ▶</NextButton>
          </div>
        )}

        {phase === 'play' &&
          words.map(word => (
            <button
              key={word.id}
              onPointerDown={() => tap(word)}
              onAnimationEnd={() => setWords(w => w.filter(x => x.id !== word.id))}
              style={{ left: `${word.x}%`, animationDuration: `${word.duration}s` }}
              className={`${s.fall} ${s.btn} absolute top-0 rounded-xl bg-white px-3 py-2 text-lg font-black text-gray-900`}
            >
              {word.text}
            </button>
          ))}

        {phase === 'over' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
            <div className="text-6xl">{won ? '🏆' : '⏰'}</div>
            <div className="text-xl font-black text-gray-900">{won ? 'Усі слова звичок у сітці!' : 'Час вийшов!'}</div>
            <div className="flex flex-wrap justify-center gap-1">
              {caught.map((w, k) => (
                <span key={k} className="rounded-md border-2 border-gray-900 bg-sky-100 px-2 text-sm font-bold">
                  {w}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              {!won && (
                <button onClick={start} className={`${s.btn} rounded-2xl bg-white px-5 py-3 text-lg font-black`}>
                  ↻ Ще раз
                </button>
              )}
              <NextButton onClick={() => onDone(mistakes)} />
            </div>
          </div>
        )}
      </div>

      <Feedback feedback={phase === 'play' ? feedback : null} />
    </MissionFrame>
  )
}
