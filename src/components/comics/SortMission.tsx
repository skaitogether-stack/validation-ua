'use client'

import { useRef, useState, type PointerEvent } from 'react'
import type { SortStep } from '../../data/comics'
import { speak } from '../../lib/comics/speech'
import { Feedback, MissionFrame, NextButton, type FeedbackState } from './Mission'
import { SpeakButton } from './Panel'
import s from './comic.module.css'

const BIN_STYLE = {
  sky: 'bg-sky-100 text-sky-900',
  rose: 'bg-rose-100 text-rose-900',
  emerald: 'bg-emerald-100 text-emerald-900',
  amber: 'bg-amber-100 text-amber-900'
} as const

type Item = SortStep['items'][number]

// Картки по одній: перетягнути в кошик (або просто торкнутися кошика).
// Помилкова картка повертається в кінець колоди
export function SortMission({ step, voiceOn, onDone }: { step: SortStep; voiceOn: boolean; onDone: (mistakes: number) => void }) {
  const [queue, setQueue] = useState<Item[]>(step.items)
  const [placed, setPlaced] = useState<Record<string, Item[]>>({})
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)
  const [shake, setShake] = useState(0)
  const [drag, setDrag] = useState<{ x: number; y: number; dx: number; dy: number } | null>(null)
  const [hoverBin, setHoverBin] = useState<string | null>(null)
  const binRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const current = queue[0]
  const done = !current

  const binAt = (x: number, y: number) =>
    step.bins.find(bin => {
      const r = binRefs.current[bin.id]?.getBoundingClientRect()
      return r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
    })?.id ?? null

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

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setDrag({ x: e.clientX, y: e.clientY, dx: 0, dy: 0 })
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag) return
    setDrag({ ...drag, dx: e.clientX - drag.x, dy: e.clientY - drag.y })
    setHoverBin(binAt(e.clientX, e.clientY))
  }
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag) return
    const bin = binAt(e.clientX, e.clientY)
    const moved = Math.abs(drag.dx) + Math.abs(drag.dy) > 10
    setDrag(null)
    setHoverBin(null)
    if (bin) drop(bin)
    else if (!moved && current) speak(current.en)
  }

  const [left, right] = step.bins

  const binView = (bin: SortStep['bins'][number]) => (
    <button
      key={bin.id}
      ref={el => {
        binRefs.current[bin.id] = el
      }}
      disabled={done}
      onClick={() => drop(bin.id)}
      className={`${s.btn} flex min-h-40 flex-1 flex-col items-center rounded-2xl p-3 ${BIN_STYLE[bin.color]} ${hoverBin === bin.id ? 'scale-105' : ''} transition-transform`}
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
      <div className="flex items-stretch gap-2 pr-1 sm:gap-3">
        {binView(left)}
        <div className="flex w-[46%] flex-shrink-0 items-center justify-center sm:w-[44%]">
          {current ? (
            <div
              key={`${current.en}-${shake}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={() => setDrag(null)}
              style={drag ? { transform: `translate(${drag.dx}px, ${drag.dy}px) rotate(${drag.dx / 20}deg)`, zIndex: 30 } : undefined}
              className={`${s.btn} ${drag ? '' : shake ? s.shake : s.pop} relative w-full cursor-grab touch-none select-none rounded-2xl bg-white p-3 text-center active:cursor-grabbing`}
            >
              <div className="text-5xl">{current.emoji}</div>
              <div className="mt-2 text-base font-extrabold leading-snug text-gray-900 sm:text-lg">{current.en}</div>
              <SpeakButton parts={current.en} className="mt-2" />
              <div className="mt-1 text-xs text-gray-400">← тягни →</div>
            </div>
          ) : (
            <div className={`${s.pop} text-center text-5xl`}>🏆</div>
          )}
        </div>
        {binView(right)}
      </div>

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
