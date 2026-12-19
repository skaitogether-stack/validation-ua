import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../api/auth/[...nextauth]/route'
import { getComic } from '../../../../data/comics'
import { getTense } from '../../../../data/tenses'
import { ComicHome } from '../../../../components/comics/ComicHome'
import { TensesSignIn } from '../../../../components/tenses/TensesSignIn'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ tenseId: string }> }): Promise<Metadata> {
  const { tenseId } = await params
  const comic = getComic(tenseId)
  const tense = getTense(tenseId)
  return comic && tense ? { title: `${comic.title} — комікс про ${tense.title} — Validation`, description: comic.tagline } : {}
}

export default async function ComicPage({ params }: { params: Promise<{ tenseId: string }> }) {
  const { tenseId } = await params
  const comic = getComic(tenseId)
  const tense = getTense(tenseId)
  if (!comic || !tense) notFound()
  if (!(await getServerSession(authOptions))) return <TensesSignIn callbackUrl={`/tenses/${tenseId}/comic`} />
  return <ComicHome comic={comic} tenseTitle={tense.title} />
}
