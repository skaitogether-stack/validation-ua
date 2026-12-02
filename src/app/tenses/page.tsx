import type { Metadata } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '../api/auth/[...nextauth]/route'
import { TensesHome } from '../../components/tenses/TensesHome'
import { TensesSignIn } from '../../components/tenses/TensesSignIn'

export const dynamic = 'force-dynamic'

const title = 'Часи англійської мови — Validation'
const description =
  'Present Simple, Continuous, Past, Future, Present Perfect: діагностика проблем, план навчання під дитину, вправи й інтервальне повторення.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: 'https://www.validation.com.ua/tenses',
    siteName: 'Validation',
    locale: 'uk_UA',
    type: 'website'
  }
}

export default async function TensesPage() {
  if (!(await getServerSession(authOptions))) return <TensesSignIn callbackUrl="/tenses" />
  return <TensesHome />
}
