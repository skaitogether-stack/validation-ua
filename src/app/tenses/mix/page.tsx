import type { Metadata } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../api/auth/[...nextauth]/route'
import { MixClient } from '../../../components/tenses/MixClient'
import { TensesSignIn } from '../../../components/tenses/TensesSignIn'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Змішане повторення — Часи англійської — Validation',
  description: 'Завдання з різних часів англійської впереміш, щоб навчитися їх не плутати.'
}

export default async function TensesMixPage() {
  if (!(await getServerSession(authOptions))) return <TensesSignIn callbackUrl="/tenses/mix" />
  return <MixClient />
}
