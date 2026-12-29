'use client'

import { useState } from 'react'
import Link from 'next/link'
import { HEROES, type Comic, type ComicStep, type Episode } from '../../data/comics'
import { nextReview } from '../../lib/tenses/check'
import { saveSkillReview, useTenseProgress } from '../../lib/tenses/progress'
import { saveEpisode, starsFor } from '../../lib/comics/progress'
import { speak, stopSpeech, useAutoVoice, type SpeechPart } from '../../lib/comics/speech'
import { NextButton, Stars } from './Mission'
import { CatchMission, FindMission, MeetMission, PickMission, PowerCard, QuizMission } from './Missions'
import { HeroAvatar, Panel, panelSpeech } from './Panel'
import { AboutMission, AudioMission, InputMission, SlotMission, TapErrorMission, ZapMission } from './SentenceMissions'
import { SortMission } from './SortMission'
import { ContrastCard, SituationMission, WriteMission } from './TeenMissions'
import s from './comic.module.css'

function stepSpeech(step: ComicStep): SpeechPart[] {
  switch (step.type) {
    case 'panel':
      return panelSpeech(step)
    case 'power':
      return [{ text: step.title, lang: 'uk' }, ...step.lines.map(l => ({ text: l.text, lang: 'uk' as const }))]
    case 'reward':
      return [{ text: `${step.title}. ${step.text}`, lang: 'uk' }]
    case 'contrast':
      return [
        { text: `${step.title}. ${step.intro}`, lang: 'uk' },
        ...step.sides.flatMap(side => [
          { text: `${side.label}. ${side.scene}`, lang: 'uk' as const },
          { text: side.en, lang: 'en' as const }
        ])
      ]
    case 'meet':
      return [{ text: 'Торкнись кожного героя, щоб дізнатися його суперсилу.', lang: 'uk' }]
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
            {(episode.heroes ?? (['tim', 'spark', 'dobot', 'bee'] as const)).map(id => (
              <HeroAvatar key={id} id={id} size="sm" />
            ))}
          </div>
          <div className="relative">
            <NextButton onClick={() => go(0)}>▶ Почати</NextButton>
          </div>
        </div>
      )}

      {(step?.type === 'panel' || step?.type === 'contrast') && (
        <div key={index}>
          {step.type === 'contrast' ? (
            <ContrastCard step={step} />
          ) : (
            <div onClick={() => advance()} className="cursor-pointer">
              <Panel panel={step} />
            </div>
          )}
          <div className="mt-5 flex items-center justify-between">
            <button
              onClick={() => go(index - 1)}
              disabled={index === 0 || !['panel', 'contrast'].includes(episode.steps[index - 1].type)}
              className="rounded-xl px-3 py-2 text-sm font-bold text-gray-500 hover:text-gray-900 disabled:invisible"
            >
              ◀ Назад
            </button>
            <NextButton onClick={() => advance()} autoFocus={step.type === 'panel'} />
          </div>
        </div>
      )}

      {step?.type === 'power' && <PowerCard key={index} step={step} onDone={() => advance()} />}
      {step?.type === 'meet' && <MeetMission key={index} step={step} onDone={advance} />}
      {step?.type === 'find' && <FindMission key={index} step={step} onDone={advance} />}
      {step?.type === 'sort' && <SortMission key={index} step={step} voiceOn={voiceOn} onDone={advance} />}
      {step?.type === 'pick' && <PickMission key={index} step={step} onDone={advance} />}
      {step?.type === 'catch' && <CatchMission key={index} step={step} onDone={advance} />}
      {step?.type === 'quiz' && <QuizMission key={index} step={step} onDone={advance} />}
      {step?.type === 'slot' && <SlotMission key={index} step={step} onDone={advance} />}
      {step?.type === 'tap-error' && <TapErrorMission key={index} step={step} onDone={advance} />}
      {step?.type === 'about' && <AboutMission key={index} step={step} onDone={advance} />}
      {step?.type === 'zap' && <ZapMission key={index} step={step} onDone={advance} />}
      {step?.type === 'input' && <InputMission key={index} step={step} onDone={advance} />}
      {step?.type === 'audio' && <AudioMission key={index} step={step} onDone={advance} />}

      {step?.type === 'situation' && <SituationMission key={index} step={step} onDone={advance} />}
      {step?.type === 'write' && <WriteMission key={index} step={step} onDone={advance} />}

      {step?.type === 'reward' && (
        <div className={`${s.panel} ${s.halftone} flex flex-col items-center gap-4 bg-gradient-to-b from-yellow-200 to-amber-300 p-6 text-center`}>
          <div className={`${s.comicTitle} relative text-3xl text-white`}>{step.heading ?? 'Місію виконано!'}</div>
          {step.card ? (
            <div className={`${s.pop} relative w-56 rounded-2xl border-4 border-gray-900 ${HEROES[step.card].bg} p-4 shadow-[6px_6px_0_#111]`}>
              <HeroAvatar id={step.card} size="lg" />
              <div className="mt-2 text-xl font-black text-gray-900">{HEROES[step.card].name}</div>
              <div className={`text-sm font-extrabold ${HEROES[step.card].text}`}>«{HEROES[step.card].catchphrase}»</div>
              <div className="mt-2 text-xs text-gray-700">{HEROES[step.card].power}</div>
            </div>
          ) : (
            <div className={`${s.pop} relative text-7xl`}>{step.icon ?? '🦸'}</div>
          )}
          <div className="relative text-xl font-black text-gray-900">{step.title}</div>
          <div className="relative max-w-md text-base font-semibold text-gray-800">{step.text}</div>
          {episode.steps.some(st => st.type !== 'panel' && st.type !== 'power' && st.type !== 'reward' && st.type !== 'meet' && st.type !== 'find') && (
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
