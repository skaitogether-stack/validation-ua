'use client'

import Link from 'next/link'
import { HEROES, type Comic } from '../../data/comics'
import { useComicProgress } from '../../lib/comics/progress'
import { Stars } from './Mission'
import { HeroAvatar } from './Panel'
import s from './comic.module.css'

export function ComicHome({ comic, tenseTitle }: { comic: Comic; tenseTitle: string }) {
  const progress = useComicProgress(comic.tenseId)
  const nextUp = comic.episodes.find(e => !progress[e.id])

  return (
    <main className="mx-auto max-w-2xl px-4 pb-16 pt-4">
      <Link href={`/tenses/${comic.tenseId}`} className="text-sm font-bold text-gray-600 hover:text-gray-900">
        ← {tenseTitle}
      </Link>

      <div className={`${s.panel} ${s.halftone} mt-3 flex flex-col items-center gap-3 bg-gradient-to-br from-sky-400 via-indigo-500 to-fuchsia-500 p-6 text-center`}>
        <div className="relative text-sm font-black uppercase tracking-widest text-yellow-200">Комікс · {tenseTitle}</div>
        <h1 className={`${s.comicTitle} relative text-4xl text-yellow-300 sm:text-5xl`}>{comic.title}</h1>
        <p className="relative max-w-md text-base font-bold text-white">{comic.tagline}</p>
        <div className="relative flex gap-3">
          {Object.values(HEROES).map(({ id }) => (
            <HeroAvatar key={id} id={id} />
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-3">
        {comic.episodes.map(episode => {
          const result = progress[episode.id]
          const isNext = nextUp?.id === episode.id
          return (
            <Link
              key={episode.id}
              href={`/tenses/${comic.tenseId}/comic/${episode.id}`}
              className={`${s.btn} flex items-center gap-4 rounded-2xl p-4 ${isNext ? 'bg-yellow-200' : 'bg-white'} hover:bg-yellow-100`}
            >
              <span className="text-5xl">{episode.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-black uppercase tracking-widest text-gray-500">{episode.label}</span>
                <span className="block text-xl font-black text-gray-900">{episode.title}</span>
                <span className="block text-sm font-semibold text-gray-600">{episode.subtitle}</span>
              </span>
              {result ? <Stars count={result.stars} size="text-xl" /> : isNext && <span className="text-2xl font-black">▶</span>}
            </Link>
          )
        })}

        {comic.upcoming.map(ep => (
          <div key={ep.title} className="flex items-center gap-4 rounded-2xl border-[3px] border-dashed border-gray-300 bg-white/60 p-4 opacity-70">
            <span className="text-5xl grayscale">{ep.icon}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-black uppercase tracking-widest text-gray-400">{ep.label}</span>
              <span className="block text-xl font-black text-gray-500">{ep.title}</span>
            </span>
            <span className="rounded-full bg-gray-200 px-2.5 py-1 text-xs font-bold text-gray-600">🔒 Скоро</span>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-gray-500">🔊 Кожну англійську репліку можна послухати. Автоозвучку можна вимкнути кнопкою вгорі епізоду.</p>
    </main>
  )
}
