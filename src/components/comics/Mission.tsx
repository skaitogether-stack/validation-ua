'use client'

import type { ReactNode } from 'react'
import { HEROES, type HeroId } from '../../data/comics'
import { HeroAvatar, SpeakButton } from './Panel'
import s from './comic.module.css'

// Рамка інтерактивної місії: герой, назва й озвучена українська інструкція
export function MissionFrame({
  title,
  voice,
  hero,
  kicker = 'Місія',
  children
}: {
  title: string
  voice?: string
  hero: HeroId
  kicker?: string
  children: ReactNode
}) {
  return (
    <div className={`${s.panel} bg-white p-4 sm:p-5`}>
      <div className="mb-4 flex items-center gap-3">
        <HeroAvatar id={hero} size="sm" />
        <div className="min-w-0 flex-1">
          <div className="text-xs font-black uppercase tracking-widest text-rose-600">{kicker}</div>
          <div className="text-xl font-black text-gray-900">{title}</div>
        </div>
        {voice && <SpeakButton parts={[{ text: voice, lang: 'uk' }]} />}
      </div>
      {voice && <p className="mb-4 text-sm text-gray-600">{voice}</p>}
      {children}
    </div>
  )
}

export interface FeedbackState {
  good: boolean
  text: string
  hero?: HeroId
}

// Реакція героя на відповідь: на помилку сміється Глючок, а не червоний хрестик
export function Feedback({ feedback }: { feedback: FeedbackState | null }) {
  if (!feedback) return <div className="min-h-16" />
  const hero = feedback.hero ?? (feedback.good ? 'tim' : 'glitch')
  return (
    <div
      key={feedback.text + feedback.good}
      className={`${s.pop} mt-4 flex min-h-16 items-center gap-3 rounded-2xl border-[3px] border-gray-900 p-3 ${feedback.good ? 'bg-emerald-100' : 'bg-fuchsia-100'}`}
    >
      <HeroAvatar id={hero} size="sm" />
      <div className="text-base font-bold text-gray-900">
        <span className="mr-1">{feedback.good ? '🎉' : HEROES[hero].id === 'glitch' ? '😜' : '🤔'}</span>
        {feedback.text}
      </div>
    </div>
  )
}

// autoFocus прокручує сторінку до кнопки, тому на довгих екранах для читання його вимикаємо
export function NextButton({ onClick, children = 'Далі ▶', autoFocus = true }: { onClick: () => void; children?: ReactNode; autoFocus?: boolean }) {
  return (
    <button autoFocus={autoFocus} onClick={onClick} className={`${s.btn} rounded-2xl bg-yellow-300 px-6 py-3 text-lg font-black text-gray-900 hover:bg-yellow-200`}>
      {children}
    </button>
  )
}

export function Stars({ count, size = 'text-4xl' }: { count: number; size?: string }) {
  return (
    <div className={`${size} tracking-wider`} aria-label={`${count} з 3 зірок`}>
      {[1, 2, 3].map(k => (
        <span key={k} className={k <= count ? '' : 'opacity-20 grayscale'}>
          ⭐
        </span>
      ))}
    </div>
  )
}
