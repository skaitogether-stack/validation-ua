import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../api/auth/[...nextauth]/route'
import { getTense, tenses } from '../../../data/tenses'
import { TenseClient } from '../../../components/tenses/TenseClient'
import { TensesSignIn } from '../../../components/tenses/TensesSignIn'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ tenseId: string }> }): Promise<Metadata> {
  const tense = getTense((await params).tenseId)
  return tense ? { title: `${tense.title} — Часи англійської — Validation`, description: tense.tagline } : {}
}

export default async function TensePage({ params }: { params: Promise<{ tenseId: string }> }) {
  const tense = getTense((await params).tenseId)
  if (!tense) notFound()
  if (!(await getServerSession(authOptions))) return <TensesSignIn callbackUrl={`/tenses/${tense.id}`} />

  const next = tenses[tenses.indexOf(tense) + 1]
  return <TenseClient tense={tense} nextTense={next ? { id: next.id, title: next.title } : undefined} />
}
