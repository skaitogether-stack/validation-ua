import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../../api/auth/[...nextauth]/route'
import { getComic } from '../../../../../data/comics'
import { ComicPlayer } from '../../../../../components/comics/ComicPlayer'
import { TensesSignIn } from '../../../../../components/tenses/TensesSignIn'

export const dynamic = 'force-dynamic'

type Params = Promise<{ tenseId: string; episodeId: string }>

function find(tenseId: string, episodeId: string) {
  const comic = getComic(tenseId)
  const k = comic?.episodes.findIndex(e => e.id === episodeId) ?? -1
  return comic && k >= 0 ? { comic, episode: comic.episodes[k], next: comic.episodes[k + 1] } : undefined
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { tenseId, episodeId } = await params
  const found = find(tenseId, episodeId)
  return found ? { title: `${found.episode.label}: ${found.episode.title} — ${found.comic.title} — Validation` } : {}
}

export default async function EpisodePage({ params }: { params: Params }) {
  const { tenseId, episodeId } = await params
  const found = find(tenseId, episodeId)
  if (!found) notFound()
  if (!(await getServerSession(authOptions))) return <TensesSignIn callbackUrl={`/tenses/${tenseId}/comic/${episodeId}`} />
  return <ComicPlayer comic={found.comic} episode={found.episode} next={found.next} />
}
