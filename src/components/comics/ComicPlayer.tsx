'use client'

import { useState } from 'react'
import Link from 'next/link'
import { HEROES, type Comic, type ComicStep, type Episode } from '../../data/comics'
import { nextReview } from '../../lib/tenses/check'
import { saveSkillReview, useTenseProgress } from '../../lib/tenses/progress'
import { saveEpisode, starsFor } from '../../lib/comics/progress'
import { speak, stopSpeech, useAutoVoice, type SpeechPart } from '../../lib/comics/speech'
import { NextButton, Stars } from './Mission'
import { ContrastCard, InputMission, MeetCard, SituationMission, WriteMission } from './Missions'
import { HeroAvatar, Panel, panelSpeech } from './Panel'
import { SortMission } from './SortMission'
import s from './comic.module.css'

// Кроки, які лише читають: їх можна гортати назад і вперед
const READING = ['panel', 'contrast', 'meet']

// Вправи: якщо вони є, наприкінці показуємо зірки
const EXERCISES = ['situation', 'sort', 'input', 'write']

function stepSpeech(step: ComicStep): SpeechPart[] {
  switch (step.type) {
    case 'panel':
      return panelSpeech(step)
    case 'reward':
      return [{ text: `${step.title}. ${step.text}`, lang: 'uk' }]
    case 'contrast':
      return [
        { text: `${step.title}. ${step.intro}`, lang: 'uk' },
        ...step.sides.flatMap(side => [
          { text: `${side.label}. ${side.scene}`, lang: 'uk' as const },
          { text: side.en, lang: 'en' as const }
        ]),
        ...step.outro.map(text => ({ text, lang: 'uk' as const }))
      ]
    case 'meet':
      return [
        { text: step.voice, lang: 'uk' },
        ...step.heroes.map(id => ({ text: `${HEROES[id].name}. ${HEROES[id].bio}`, lang: 'uk' as const }))
      ]
    case 'sort':
      return [
        { text: step.voice, lang: 'uk' },
        { text: step.items[0].en, lang: 'en' }
      ]
    default:
      return [{ text: step.voice, lang: 'uk' }]
  }
}

export function ComicPlayer({ comic, episode, next }: { comic: Comic; episode: Episode; next?: Episode }) {
  const [index, setIndex] = useState(-1)
  const [mistakes, setMistakes] = useState(0)
  const [voiceOn, setVoiceOn] = useAutoVoice()
  const tenseProgress = useTenseProgress(comic.tenseId)

  const go = (to: number, addMistakes = 0) => {
    const total = mistakes + addMistakes
    setMistakes(total)
    setIndex(to)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const step = episode.steps[to]
    if (step?.type === 'reward') {
      saveEpisode(comic.tenseId, episode.id, total)
      if (episode.skillId) {
        // епізод — це тренування навички: ставимо її в інтервальне повторення розділу «Часи»
        const prev = tenseProgress.skills?.[episode.skillId]
        saveSkillReview(comic.tenseId, episode.skillId, nextReview(prev, total, Date.now()))
      }
    }
    if (step && voiceOn) speak(stepSpeech(step))
    else stopSpeech()
  }

  const step = episode.steps[index]
  const advance = (m = 0) => go(index + 1, m)
  const percent = Math.round((Math.max(0, index) / (episode.steps.length - 1)) * 100)

  return (
    <main className="mx-auto max-w-2xl px-4 pb-16 pt-4">
      <div className="mb-3 flex items-center gap-3">
        <Link href={`/tenses/${comic.tenseId}/comic`} onClick={stopSpeech} className="text-sm font-bold text-gray-600 hover:text-gray-900">
          ← Епізоди
        </Link>
        <div className="h-3 flex-1 overflow-hidden rounded-full border-2 border-gray-900 bg-white">
          <div className="h-full bg-yellow-400 transition-all" style={{ width: `${percent}%` }} />
        </div>
        <button
          onClick={() => setVoiceOn(!voiceOn)}
          title={voiceOn ? 'Вимкнути автоозвучку' : 'Увімкнути автоозвучку'}
          className="rounded-full border-2 border-gray-900 bg-white px-2 py-0.5 text-lg"
        >
          {voiceOn ? '🔊' : '🔇'}
        </button>
      </div>

      {index === -1 && (
        <div className={`${s.panel} ${s.halftone} flex min-h-[460px] flex-col items-center justify-center gap-4 bg-gradient-to-br from-sky-400 via-indigo-500 to-fuchsia-500 p-6 text-center`}>
          <div className="relative text-sm font-black uppercase tracking-widest text-yellow-200">
            {comic.title} · {episode.label}
          </div>
          <div className="relative text-7xl">{episode.icon}</div>
          <h1 className={`${s.comicTitle} relative text-4xl text-yellow-300 sm:text-5xl`}>{episode.title}</h1>
          <div className="relative text-lg font-bold text-white">{episode.subtitle}</div>
          <div className="relative flex gap-2">
            {Object.values(HEROES).map(({ id }) => (
              <HeroAvatar key={id} id={id} size="sm" />
            ))}
          </div>
          <div className="relative">
            <NextButton onClick={() => go(0)}>▶ Почати</NextButton>
          </div>
        </div>
      )}

      {(step?.type === 'panel' || step?.type === 'contrast' || step?.type === 'meet') && (
        <div key={index}>
          {step.type === 'contrast' ? (
            <ContrastCard step={step} />
          ) : step.type === 'meet' ? (
            <MeetCard step={step} />
          ) : (
            <div onClick={() => advance()} className="cursor-pointer">
              <Panel panel={step} />
            </div>
          )}
          <div className="mt-5 flex items-center justify-between">
            <button
              onClick={() => go(index - 1)}
              disabled={index === 0 || !READING.includes(episode.steps[index - 1].type)}
              className="rounded-xl px-3 py-2 text-sm font-bold text-gray-500 hover:text-gray-900 disabled:invisible"
            >
              ◀ Назад
            </button>
            <NextButton onClick={() => advance()} autoFocus={step.type === 'panel'} />
          </div>
        </div>
      )}

      {step?.type === 'sort' && <SortMission key={index} step={step} voiceOn={voiceOn} onDone={advance} />}
      {step?.type === 'input' && <InputMission key={index} step={step} onDone={advance} />}

      {step?.type === 'situation' && <SituationMission key={index} step={step} onDone={advance} />}
      {step?.type === 'write' && <WriteMission key={index} step={step} onDone={advance} />}

      {step?.type === 'reward' && (
        <div className={`${s.panel} ${s.halftone} flex flex-col items-center gap-4 bg-gradient-to-b from-yellow-200 to-amber-300 p-6 text-center`}>
          <div className={`${s.comicTitle} relative text-3xl text-white`}>{step.heading}</div>
          <div className={`${s.pop} relative text-7xl`}>{step.icon}</div>
          <div className="relative text-xl font-black text-gray-900">{step.title}</div>
          <div className="relative max-w-md text-base font-semibold text-gray-800">{step.text}</div>
          {episode.steps.some(st => EXERCISES.includes(st.type)) && (
            <div className="relative">
              <Stars count={starsFor(mistakes)} />
              <div className="text-sm font-bold text-gray-700">{mistakes === 0 ? 'Без жодної помилки!' : `Помилок: ${mistakes}`}</div>
            </div>
          )}
          <div className="relative flex flex-wrap justify-center gap-3">
            {next ? (
              <Link href={`/tenses/${comic.tenseId}/comic/${next.id}`} className={`${s.btn} rounded-2xl bg-yellow-300 px-6 py-3 text-lg font-black text-gray-900`}>
                {next.label}: {next.title} ▶
              </Link>
            ) : (
              <Link href={`/tenses/${comic.tenseId}`} className={`${s.btn} rounded-2xl bg-yellow-300 px-6 py-3 text-lg font-black text-gray-900`}>
                До вправ Present Simple ▶
              </Link>
            )}
            <Link href={`/tenses/${comic.tenseId}/comic`} className={`${s.btn} rounded-2xl bg-white px-6 py-3 text-lg font-black text-gray-900`}>
              Усі епізоди
            </Link>
          </div>
        </div>
      )}
    </main>
  )
}
