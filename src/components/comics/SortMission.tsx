'use client'

import { useState } from 'react'
import type { SortStep } from '../../data/comics'
import { speak } from '../../lib/comics/speech'
import { Feedback, MissionFrame, NextButton, type FeedbackState } from './Mission'
import { SpeakButton } from './Panel'
import { useDragDrop } from './useDragDrop'
import s from './comic.module.css'

const BIN_STYLE = {
  sky: 'bg-sky-100 text-sky-900',
  rose: 'bg-rose-100 text-rose-900',
  emerald: 'bg-emerald-100 text-emerald-900',
  amber: 'bg-amber-100 text-amber-900'
} as const

type Item = SortStep['items'][number]

// Картки по одній: перетягнути в кошик (або просто торкнутися кошика). 2 кошики — обабіч картки, 3–4 — під нею.
// Помилкова картка повертається в кінець колоди
export function SortMission({ step, voiceOn, onDone }: { step: SortStep; voiceOn: boolean; onDone: (mistakes: number) => void }) {
  const [queue, setQueue] = useState<Item[]>(step.items)
  const [placed, setPlaced] = useState<Record<string, Item[]>>({})
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)
  const [shake, setShake] = useState(0)

  const current = queue[0]
  const done = !current

  const showNext = (rest: Item[]) => {
    setQueue(rest)
    if (voiceOn && rest[0]) setTimeout(() => speak(rest[0].en), 700)
  }

  const drop = (binId: string) => {
    if (!current) return
    if (current.bin === binId) {
      setPlaced(p => ({ ...p, [binId]: [...(p[binId] ?? []), current] }))
      setFeedback({ good: true, text: current.after ?? 'Так! Правильно!', hero: step.hero })
      if (current.after) speak(current.after)
      showNext(queue.slice(1))
    } else {
      const right = step.bins.find(b => b.id === current.bin)!
      setMistakes(m => m + 1)
      setShake(k => k + 1)
      setFeedback({ good: false, text: right.wrong })
      // помилкову картку відкладаємо на пізніше, щоб відповідь треба було пригадати
      showNext(queue.length > 1 ? [...queue.slice(1), current] : queue)
    }
  }

  const { dragging, hover, handlers, style, target } = useDragDrop(drop, () => current && speak(current.en))
  const wide = step.bins.length > 2

  const [left, right] = step.bins

  const card = current ? (
    <div
      key={`${current.en}-${shake}`}
      {...handlers}
      style={style}
      className={`${s.btn} ${dragging ? '' : shake ? s.shake : s.pop} relative w-full cursor-grab touch-none select-none rounded-2xl bg-white p-3 text-center active:cursor-grabbing`}
    >
      <div className="text-5xl">{current.emoji}</div>
      <div className="mt-2 text-base font-extrabold leading-snug text-gray-900 sm:text-lg">{current.en}</div>
      <SpeakButton parts={current.en} className="mt-2" />
      <div className="mt-1 text-xs text-gray-400">{wide ? '↓ тягни ↓' : '← тягни →'}</div>
    </div>
  ) : (
    <div className={`${s.pop} text-center text-5xl`}>🏆</div>
  )

  const binView = (bin: SortStep['bins'][number]) => (
    <button
      key={bin.id}
      ref={target(bin.id)}
      disabled={done}
      onClick={() => drop(bin.id)}
      className={`${s.btn} flex flex-1 flex-col items-center rounded-2xl p-3 ${wide ? 'min-h-28' : 'min-h-40'} ${BIN_STYLE[bin.color]} ${hover === bin.id ? 'scale-105' : ''} transition-transform`}
    >
      <span className="text-4xl">{bin.icon}</span>
      <span className="mt-1 text-sm font-black tracking-wide">{bin.label}</span>
      <span className="mt-2 flex flex-wrap justify-center gap-1 text-2xl">
        {(placed[bin.id] ?? []).map(item => (
          <span key={item.en} className={s.pop}>
            {item.emoji}
          </span>
        ))}
      </span>
    </button>
  )

  return (
    <MissionFrame title={step.title} voice={step.voice} hero={step.hero}>
      {wide ? (
        <>
          <div className="mx-auto flex min-h-56 w-full max-w-xs items-center justify-center">{card}</div>
          <div className={`mt-4 grid gap-2 sm:gap-3 ${step.bins.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`}>{step.bins.map(binView)}</div>
        </>
      ) : (
        <div className="flex items-stretch gap-2 pr-1 sm:gap-3">
          {binView(left)}
          <div className="flex w-[46%] flex-shrink-0 items-center justify-center sm:w-[44%]">{card}</div>
          {binView(right)}
        </div>
      )}

      <div className="mt-3 text-center text-sm font-bold text-gray-500">
        {step.items.length - queue.length} / {step.items.length}
      </div>

      <Feedback feedback={feedback} />
      {done && (
        <div className="mt-4 text-center">
          <NextButton onClick={() => onDone(mistakes)} />
        </div>
      )}
    </MissionFrame>
  )
}
