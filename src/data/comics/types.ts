// Комікси для вивчення часів (12–15 років): історія, у якій непорозуміння створює саме правило,
// далі правило прямо, розібраний приклад і вправи. Критерії — .claude/skills/explain-for-teens

export type HeroId = 'max' | 'sonya' | 'leo'

export interface Hero {
  id: HeroId
  name: string
  emoji: string
  badge: string
  // tailwind-класи для кольору героя
  ring: string
  bg: string
  bio: string
}

export type SceneBg = 'room' | 'chat'

// Персонаж у кадрі: герой коміксу або предмет (емодзі чи малюнок)
export interface Actor {
  hero?: HeroId
  emoji?: string
  name?: string
  small?: boolean
  // намальований предмет, для якого немає емодзі
  prop?: 'guitar-case'
  // співрозмовник вийшов із мережі
  away?: boolean
}

export interface Bubble {
  // індекс персонажа в scene.actors
  by: number
  // англійська репліка; без неї герой говорить українською (uk)
  en?: string
  // переклад під англійською реплікою або сама українська репліка
  uk?: string
  // думка героя, а не слова вголос
  think?: boolean
  // що герой уявляє: емодзі великим розміром
  picture?: string
}

export interface PanelStep {
  type: 'panel'
  caption?: string
  bg: SceneBg
  actors: Actor[]
  bubbles: Bubble[]
}

export interface MeetStep {
  type: 'meet'
  title: string
  voice: string
  heroes: HeroId[]
}

// Правило через контраст: схожі випадки поруч, виділено лише різницю
export interface ContrastStep {
  type: 'contrast'
  title: string
  intro: string
  // mark — частина речення, яку виділяємо
  sides: { label: string; icon: string; scene: string; en: string; mark: string; uk: string }[]
  outro: string[]
}

// Обрати речення за змістом ситуації (situation) або зрозуміти чуже речення (quote).
// У options перший варіант правильний; explain — як зрозуміють помилку і що спитати в себе
export interface SituationStep {
  type: 'situation'
  title: string
  voice: string
  hero: HeroId
  items: {
    emoji: string
    situation?: string
    quote?: string
    options: [string, string]
    good: string
    explain: string
    words?: { en: string; uk: string }[]
  }[]
}

// Розкласти картки у два кошики (перетягнути або торкнутися кошика).
// why — чому картка належить саме сюди: показуємо, коли її поклали не туди
export interface SortStep {
  type: 'sort'
  title: string
  voice: string
  hero: HeroId
  bins: { id: string; icon: string; label: string; color: 'sky' | 'amber'; why: string }[]
  items: { emoji: string; en: string; uk: string; bin: string; after: string }[]
}

// Вписати форму дієслова з клавіатури
export interface InputStep {
  type: 'input'
  title: string
  voice: string
  hero: HeroId
  items: { emoji: string; prompt: string; uk: string; base: string; answer: string; explain: string }[]
}

// Яку саме помилку шукаємо у власному реченні учня (src/lib/comics/writing.ts)
export type WriteCheck = 'general' | 'be' | 'verb' | 'one' | 'many' | 'spelling'

// Власні речення й пояснення вибору своїми словами
export interface WriteStep {
  type: 'write'
  title: string
  voice: string
  hero: HeroId
  // скільки тем обрати; якщо дорівнює кількості тем, вибору немає
  pick: number
  topics: { id: string; icon: string; label: string; start: string; check: WriteCheck; words: { en: string; uk: string }[] }[]
  sample: { en: string; reason: string }
}

export interface RewardStep {
  type: 'reward'
  heading: string
  icon: string
  title: string
  text: string
}

export type ComicStep = PanelStep | MeetStep | ContrastStep | SituationStep | SortStep | InputStep | WriteStep | RewardStep

export interface Episode {
  id: string
  label: string
  title: string
  subtitle: string
  icon: string
  // навичка з розділу «Часи»: після епізоду записуємо її в план повторення
  skillId?: string
  steps: ComicStep[]
}

export interface Comic {
  tenseId: string
  title: string
  tagline: string
  episodes: Episode[]
  // епізоди, які ще в розробці: показуємо як «скоро»
  upcoming: { label: string; title: string; icon: string }[]
}
