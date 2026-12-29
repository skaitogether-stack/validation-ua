'use client'

import { HEROES, type Actor, type Bubble, type HeroId, type PanelStep, type SceneBg } from '../../data/comics'
import { speak, type SpeechPart } from '../../lib/comics/speech'
import s from './comic.module.css'

const BG: Record<SceneBg, string> = {
  room: 'bg-gradient-to-b from-indigo-100 via-slate-100 to-amber-100',
  chat: 'bg-gradient-to-b from-emerald-100 via-teal-50 to-sky-200'
}

export function SpeakButton({ parts, className = '' }: { parts: SpeechPart[] | string; className?: string }) {
  return (
    <button
      type="button"
      aria-label="Послухати"
      onClick={e => {
        e.stopPropagation()
        speak(parts)
      }}
      className={`inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border-2 border-gray-900 bg-white text-base hover:bg-yellow-100 ${className}`}
    >
      🔊
    </button>
  )
}

export function HeroAvatar({ id, size = 'md' }: { id: HeroId; size?: 'sm' | 'md' | 'lg' }) {
  const hero = HEROES[id]
  const box = size === 'lg' ? 'h-24 w-24 text-6xl sm:h-28 sm:w-28 sm:text-7xl' : size === 'md' ? 'h-16 w-16 text-4xl' : 'h-10 w-10 text-2xl'
  const badge = size === 'sm' ? 'text-xs' : 'text-lg'
  return (
    <span className={`relative inline-flex flex-shrink-0 items-center justify-center rounded-full ring-4 ${hero.ring} ${hero.bg} ${box}`}>
      <span aria-hidden>{hero.emoji}</span>
      <span aria-hidden className={`absolute -bottom-1 -right-1 rounded-full bg-white px-0.5 ${badge}`}>
        {hero.badge}
      </span>
    </span>
  )
}

// Речення, у якому виділено лише потрібну частину
export function Marked({ text, mark }: { text: string; mark: string }) {
  const at = text.indexOf(mark)
  if (at < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-sm bg-yellow-300 text-gray-900">{mark}</mark>
      {text.slice(at + mark.length)}
    </>
  )
}

// Гітара в чохлі: емодзі немає, а для сюжету важливо, що Макс зараз не грає
function GuitarCase() {
  return (
    <svg viewBox="0 0 60 130" className="h-36 w-auto" role="img" aria-label="Гітара в чохлі">
      <path
        d="M25 6h10l2 52c10 2 14 9 11 18-1 4-1 6 2 10 9 14 2 38-20 38S1 100 10 86c3-4 3-6 2-10-3-9 1-16 11-18z"
        fill="#334155"
        stroke="#111"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M30 12v108" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M20 92h20" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

function ActorView({ actor }: { actor: Actor }) {
  const hero = actor.hero ? HEROES[actor.hero] : undefined
  const label = actor.name ?? hero?.name
  return (
    <div className="flex flex-col items-center">
      <div>
        <div className={actor.away ? 'opacity-50 grayscale' : ''}>
          {actor.prop === 'guitar-case' ? (
            <GuitarCase />
          ) : hero ? (
            <HeroAvatar id={hero.id} size={actor.small ? 'md' : 'lg'} />
          ) : (
            <span className={actor.small ? 'text-6xl' : 'text-8xl sm:text-9xl'}>{actor.emoji}</span>
          )}
        </div>
      </div>
      {label && (
        <div className="mt-1 rounded-md border-2 border-gray-900 bg-white px-1.5 text-xs font-bold text-gray-900">{label}</div>
      )}
    </div>
  )
}

const bubbleSpeech = (b: Bubble): SpeechPart => (b.en ? { text: b.en, lang: 'en' } : { text: b.uk ?? '', lang: 'uk' })

export function panelSpeech(panel: PanelStep): SpeechPart[] {
  return [
    ...(panel.caption ? [{ text: panel.caption, lang: 'uk' as const }] : []),
    ...panel.bubbles.map(bubbleSpeech)
  ]
}

export function Panel({ panel }: { panel: PanelStep }) {
  return (
    <div className={`${s.panel} ${s.halftone} ${BG[panel.bg]} flex min-h-[400px] flex-col p-4 sm:min-h-[440px]`}>
      {panel.caption && (
        <div className={`${s.caption} relative z-10 mb-3 self-start rounded-md px-3 py-1.5 text-sm font-bold text-gray-900 sm:text-base`}>
          {panel.caption}
        </div>
      )}

      <div className="relative z-10 flex flex-col gap-5">
        {panel.bubbles.map((b, k) => {
          const right = panel.actors.length > 1 && b.by >= panel.actors.length / 2
          return (
            <div
              key={k}
              style={{ animationDelay: `${0.25 + k * 0.6}s` }}
              className={`${s.bubble} ${right ? s.tailRight : s.tailLeft} ${b.think ? s.think : ''} flex max-w-[85%] items-center gap-2 px-4 py-2.5 ${right ? 'self-end' : 'self-start'}`}
            >
              <span>
                <span className="block text-lg font-extrabold text-gray-900 sm:text-xl">{b.en ?? b.uk}</span>
                {b.en && b.uk && <span className="block text-base text-gray-700">{b.uk}</span>}
                {b.picture && (
                  <span className="mt-1 block text-5xl" aria-hidden>
                    {b.picture}
                  </span>
                )}
              </span>
              {b.en && <SpeakButton parts={b.en} />}
            </div>
          )
        })}
      </div>

      <div className="relative z-10 mt-auto flex items-end justify-around gap-2 pt-8">
        {panel.actors.map((actor, k) => (
          <ActorView key={k} actor={actor} />
        ))}
      </div>
    </div>
  )
}
