'use client'

import { HEROES, type Actor, type HeroId, type PanelStep, type SceneBg } from '../../data/comics'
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
  forge: 'bg-gradient-to-b from-amber-200 via-orange-300 to-red-400'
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
    <span className={`relative inline-flex items-center justify-center rounded-full ring-4 ${hero.ring} ${hero.bg} ${box}`}>
      <span aria-hidden>{hero.emoji}</span>
      <span aria-hidden className={`absolute -bottom-1 -right-1 rounded-full bg-white px-0.5 ${badge}`}>
        {hero.badge}
      </span>
    </span>
  )
}

function ActorView({ actor }: { actor: Actor }) {
  const hero = actor.hero ? HEROES[actor.hero] : undefined
  const label = actor.name ?? hero?.name
  return (
    <div className="flex flex-col items-center">
      <div className={`h-9 text-3xl font-black leading-none ${actor.dots ? s.dots : 'invisible'}`}>• • •</div>
      <div className={`relative ${actor.hero === 'glitch' || actor.hero === 'mrnow' ? s.bounce : ''}`}>
        <div className={actor.frozen ? s.frozen : ''}>
          {hero ? (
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

export function panelSpeech(panel: PanelStep): SpeechPart[] {
  return [
    ...(panel.caption ? [{ text: panel.caption, lang: 'uk' as const }] : []),
    ...panel.bubbles.map(b => ({ text: b.en, lang: 'en' as const }))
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
              className={`${s.bubble} ${right ? s.tailRight : s.tailLeft} ${b.shout ? s.shout : ''} flex max-w-[85%] items-center gap-2 px-4 py-2.5 ${right ? 'self-end' : 'self-start'}`}
            >
              <span className={`text-lg font-extrabold text-gray-900 sm:text-xl ${b.shout ? 'uppercase' : ''}`}>{b.en}</span>
              <SpeakButton parts={b.en} />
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
