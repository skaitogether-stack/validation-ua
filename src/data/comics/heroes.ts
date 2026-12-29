import type { Hero, HeroId } from './types'

export const HEROES: Record<HeroId, Hero> = {
  max: {
    id: 'max',
    name: 'Макс',
    emoji: '🧑‍🦱',
    badge: '📱',
    ring: 'ring-indigo-500',
    bg: 'bg-indigo-100',
    bio: '14 років. Грає на гітарі, малює комікси. Хвилюється, коли пише англійською.'
  },
  sonya: {
    id: 'sonya',
    name: 'Соня',
    emoji: '👩‍🦰',
    badge: '🎒',
    ring: 'ring-rose-500',
    bg: 'bg-rose-100',
    bio: '14 років. Катається на скейті. Любить розбиратися, чому речення означає саме це.'
  },
  leo: {
    id: 'leo',
    name: 'Лео',
    emoji: '👱‍♂️',
    badge: '🌍',
    ring: 'ring-emerald-500',
    bg: 'bg-emerald-100',
    bio: '14 років. Живе в Ірландії. Українською не розмовляє, тож розуміє рівно те, що написано.'
  }
}
