'use client'

import { HEROES, type Actor, type Bubble, type HeroId, type PanelStep, type SceneBg } from '../../data/comics'
import { speak, type SpeechPart } from '../../lib/comics/speech'
import s from './comic.module.css'

export const BG: Record<SceneBg, string> = {
  sunrise: 'bg-gradient-to-b from-amber-200 via-orange-200 to-sky-300',
  street: 'bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-200',
  bakery: 'bg-gradient-to-b from-amber-100 via-orange-100 to-rose-200',
  frozen: 'bg-gradient-to-b from-cyan-100 via-sky-200 to-sky-400',
  roof: 'bg-gradient-to-b from-sky-300 via-slate-200 to-slate-400',
  villain: 'bg-gradient-to-b from-indigo-950 via-purple-800 to-fuchsia-700',
  sky: 'bg-gradient-to-b from-sky-400 via-sky-200 to-white',
  school: 'bg-gradient-to-b from-lime-100 via-emerald-100 to-emerald-300',
  garden: 'bg-gradient-to-b from-sky-200 via-lime-100 to-pink-200',
  station: 'bg-gradient-to-b from-slate-200 via-sky-100 to-stone-300',
  forge: 'bg-gradient-to-b from-amber-200 via-orange-300 to-red-400',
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
      <div className={`h-9 text-3xl font-black leading-none ${actor.dots ? s.dots : 'invisible'}`}>• • •</div>
      <div className={`relative ${actor.hero === 'glitch' || actor.hero === 'mrnow' ? s.bounce : ''}`}>
        <div className={actor.frozen ? s.frozen : actor.away ? 'opacity-50 grayscale' : ''}>
          {actor.prop === 'guitar-case' ? (
            <GuitarCase />
          ) : hero ? (
            <HeroAvatar id={hero.id} size={actor.small ? 'md' : 'lg'} />
          ) : (
            <span className={actor.small ? 'text-6xl' : 'text-8xl sm:text-9xl'}>{actor.emoji}</span>
          )}
        </div>
        {actor.frozen && (
          <>
            <span className={s.ice} />
            <span className="absolute -right-2 -top-2 text-2xl">❄️</span>
          </>
        )}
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
  const dark = panel.bg === 'villain'
  const effect = panel.effect === 'ray' ? s.ray : panel.effect === 'flash' ? s.flash : panel.effect === 'thaw' ? s.thaw : ''

  return (
    <div className={`${s.panel} ${s.halftone} ${BG[panel.bg]} ${effect} flex min-h-[400px] flex-col p-4 sm:min-h-[440px]`}>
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
              className={`${s.bubble} ${right ? s.tailRight : s.tailLeft} ${b.shout ? s.shout : ''} ${b.think ? s.think : ''} flex max-w-[85%] items-center gap-2 px-4 py-2.5 ${right ? 'self-end' : 'self-start'}`}
            >
              <span>
                <span className={`block text-lg font-extrabold text-gray-900 sm:text-xl ${b.shout ? 'uppercase' : ''}`}>{b.en ?? b.uk}</span>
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

      <div className={`relative z-10 mt-auto flex items-end justify-around gap-2 pt-4 ${panel.effect === 'glitch' ? s.glitch : ''}`}>
        {panel.actors.map((actor, k) => (
          <ActorView key={k} actor={actor} />
        ))}
      </div>

      {dark && <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(250,204,21,0.25),transparent_60%)]" />}
    </div>
  )
}
