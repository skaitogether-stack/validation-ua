import { headers } from 'next/headers'
import { detectInAppBrowser } from '../../lib/inAppBrowser'
import { StandaloneSignIn } from '../StandaloneSignIn'

const STEPS = [
  { icon: '🔍', title: 'Пройдіть діагностику', text: 'Короткий тест покаже, що саме не так: значення, форма чи правопис.' },
  { icon: '📋', title: 'Отримайте план', text: 'Вчимо лише проблемні місця — правило, кольорові формули й вправи.' },
  { icon: '🔁', title: 'Повторюйте', text: 'Нагадування через кілька днів і змішані тести, щоб часи не плуталися.' }
]

// Вхід у розділ «Часи англійської», як і в інші розділи: після авторизації повертаємо на ту саму сторінку
export async function TensesSignIn({ callbackUrl }: { callbackUrl: string }) {
  const inApp = detectInAppBrowser((await headers()).get('user-agent'))
  return (
    <StandaloneSignIn
      inApp={inApp}
      callbackUrl={callbackUrl}
      icon="⏳"
      title="Часи англійської мови"
      subtitle="Від Present Simple до Present Perfect: діагностика, план під проблему й повторення."
      steps={STEPS}
      note="Безкоштовно. Вхід через Google займає кілька секунд."
    />
  )
}
