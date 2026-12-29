import type { Hero, HeroId } from './types'

export const HEROES: Record<HeroId, Hero> = {
  tim: {
    id: 'tim',
    name: 'Тім Таймер',
    emoji: '🧒',
    badge: '⌚',
    ring: 'ring-sky-500',
    bg: 'bg-sky-100',
    text: 'text-sky-800',
    power: 'Бачить • • • над звичками й фактами. Відрізняє «щодня» від «зараз».',
    catchphrase: "Every day? It's my way!"
  },
  spark: {
    id: 'spark',
    name: 'Спарк',
    emoji: '👧',
    badge: '⚡',
    ring: 'ring-amber-500',
    bg: 'bg-amber-100',
    text: 'text-amber-800',
    power: 'Блискавкою S додає -s до дієслова після he, she, it.',
    catchphrase: 'He, she, it — S fits!'
  },
  dobot: {
    id: 'dobot',
    name: 'Ду-Бот',
    emoji: '🤖',
    badge: '🛡️',
    ring: 'ring-orange-500',
    bg: 'bg-orange-100',
    text: 'text-orange-800',
    power: 'Руки DO і DOES будують питання й заперечення. DOES забирає S собі.',
    catchphrase: 'Does takes the S!'
  },
  bee: {
    id: 'bee',
    name: 'Бі',
    emoji: '🐝',
    badge: '✨',
    ring: 'ring-yellow-400',
    bg: 'bg-yellow-100',
    text: 'text-yellow-800',
    power: 'Приносить am / is / are туди, де немає дієслова-дії.',
    catchphrase: 'No action? Call Bee!'
  },
  mrnow: {
    id: 'mrnow',
    name: 'Містер Зараз',
    emoji: '🦹',
    badge: '⏱️',
    ring: 'ring-violet-600',
    bg: 'bg-violet-200',
    text: 'text-violet-900',
    power: 'Заморожує все в одну мить «зараз». Ненавидить звички й розклади.',
    catchphrase: 'No more "every day"! Only NOW!'
  },
  glitch: {
    id: 'glitch',
    name: 'Глючок',
    emoji: '👾',
    badge: '💥',
    ring: 'ring-fuchsia-500',
    bg: 'bg-fuchsia-100',
    text: 'text-fuchsia-800',
    power: 'Псує речення й підсовує «зараз» замість звички.',
    catchphrase: 'Ha-ha! Catch me!'
  },
  max: {
    id: 'max',
    name: 'Макс',
    emoji: '🧑‍🦱',
    badge: '📱',
    ring: 'ring-indigo-500',
    bg: 'bg-indigo-100',
    text: 'text-indigo-800',
    power: 'Грає на гітарі й малює комікси.',
    catchphrase: 'I play the guitar.'
  },
  sonya: {
    id: 'sonya',
    name: 'Соня',
    emoji: '👩‍🦰',
    badge: '🎒',
    ring: 'ring-rose-500',
    bg: 'bg-rose-100',
    text: 'text-rose-800',
    power: 'Катається на скейті й легко пояснює складне.',
    catchphrase: 'We skate.'
  },
  leo: {
    id: 'leo',
    name: 'Лео',
    emoji: '👱‍♂️',
    badge: '🌍',
    ring: 'ring-emerald-500',
    bg: 'bg-emerald-100',
    text: 'text-emerald-800',
    power: 'Живе в Ірландії, грає на барабанах.',
    catchphrase: 'I play the drums.'
  }
}
