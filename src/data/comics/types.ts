// Комікси для вивчення часів: короткі кадри з бульбашками (англійською, з озвучкою) чергуються
// з інтерактивними «місіями». Українською лише підписи кадрів та підказки до вправ.

export type HeroId = 'tim' | 'spark' | 'dobot' | 'bee' | 'mrnow' | 'glitch'

export interface Hero {
  id: HeroId
  name: string
  emoji: string
  badge: string
  // tailwind-класи для кольору героя
  ring: string
  bg: string
  text: string
  power: string
  catchphrase: string
}

export type SceneBg = 'sunrise' | 'street' | 'bakery' | 'frozen' | 'roof' | 'villain' | 'sky' | 'school' | 'garden' | 'station' | 'forge'
export type SceneEffect = 'glitch' | 'ray' | 'thaw' | 'flash'

// Персонаж у кадрі: герой коміксу або мешканець міста (просто емодзі)
export interface Actor {
  hero?: HeroId
  emoji?: string
  name?: string
  frozen?: boolean
  // світяться • • • — символ Present Simple: дія повторюється
  dots?: boolean
  small?: boolean
}

export interface Bubble {
  // індекс персонажа в scene.actors
  by: number
  en: string
  shout?: boolean
}

export interface PanelStep {
  type: 'panel'
  caption?: string
  bg: SceneBg
  effect?: SceneEffect
  actors: Actor[]
  bubbles: Bubble[]
}

// Картка-суперсила: правило у вигляді вміння героя
export interface PowerStep {
  type: 'power'
  hero: HeroId
  title: string
  lines: { icon: string; text: string }[]
  examples: { en: string; ua: string }[]
}

export interface MeetStep {
  type: 'meet'
  title: string
  heroes: HeroId[]
}

// Знайти • • • у мініатюрах кадрів
export interface FindStep {
  type: 'find'
  title: string
  voice: string
  scenes: { bg: SceneBg; emoji: string; en: string; x: number; y: number }[]
}

// Розкласти картки по кошиках (перетягнути або торкнутися кошика)
export interface SortStep {
  type: 'sort'
  title: string
  voice: string
  hero: HeroId
  // 2 кошики — по боках від картки; 3–4 — сіткою під карткою
  bins: { id: string; icon: string; label: string; color: 'sky' | 'rose' | 'emerald' | 'amber'; wrong: string }[]
  items: { emoji: string; en: string; bin: string; after?: string }[]
}

// Розморозити мешканця: обрати бульбашку про звичку
export interface PickStep {
  type: 'pick'
  title: string
  voice: string
  items: { emoji: string; name: string; options: [string, string]; explain: string }[]
}

// Ловилка: торкатися лише слів-підказок звички
export interface CatchStep {
  type: 'catch'
  title: string
  voice: string
  good: string[]
  bad: string[]
  goal: number
  seconds: number
  wrong: string
}

// Питання з пропуском; boss — бій із глючком зі шкалою здоров'я
export interface QuizStep {
  type: 'quiz'
  title: string
  voice: string
  hero: HeroId
  boss?: HeroId
  // ім'я боса, якщо це особливий вид глючка (Зайвун, S-крадій)
  bossName?: string
  items: { emoji?: string; prompt: string; options: string[]; explain: string }[]
}

// Перетягнути токен (Бі) у пропуск речення або «додому» (вулик), якщо він тут не потрібен
export interface SlotStep {
  type: 'slot'
  title: string
  voice: string
  hero: HeroId
  token: { emoji: string; label: string }
  home: { icon: string; label: string }
  // fill — слово, яке стає в пропуск; без fill токен має летіти додому
  items: { emoji?: string; prompt: string; fill?: string; explain: string }[]
}

// Торкнутися зайвого слова в реченні: у text воно позначене *зірочками*
export interface TapErrorStep {
  type: 'tap-error'
  title: string
  voice: string
  hero: HeroId
  items: { text: string; fixed: string; explain: string }[]
}

// Речення про себе: дитина обирає картинку про себе, а потім вирішує, чи потрібна Бі
export interface AboutStep {
  type: 'about'
  title: string
  voice: string
  hero: HeroId
  // слово на кнопці Бі (для «I» — am)
  beeWord: string
  // {} у prompt — місце для обраного слова, ___ — місце для Бі; bee — чи потрібна вона тут
  rows: { ask: string; prompt: string; choices: { emoji: string; en: string }[]; bee: boolean; explain: string }[]
}

// Тир: торкнутися лише тих дієслів, яким потрібна S. Кожен раунд — кілька речень
export interface ZapStep {
  type: 'zap'
  title: string
  voice: string
  hero: HeroId
  rounds: { subject: string; verb: string; rest: string; who: string; form?: string }[][]
}

// Вписати форму слова з клавіатури
export interface InputStep {
  type: 'input'
  title: string
  voice: string
  hero: HeroId
  items: { emoji?: string; prompt: string; base: string; answer: string; explain: string }[]
}

// Прослухати два варіанти й обрати правильний — без тексту на екрані
export interface AudioStep {
  type: 'audio'
  title: string
  voice: string
  hero: HeroId
  items: { emoji: string; right: string; wrong: string; explain: string }[]
}

export interface RewardStep {
  type: 'reward'
  card?: HeroId
  title: string
  text: string
}

export type ComicStep =
  | PanelStep
  | PowerStep
  | MeetStep
  | FindStep
  | SortStep
  | PickStep
  | CatchStep
  | QuizStep
  | SlotStep
  | TapErrorStep
  | AboutStep
  | ZapStep
  | InputStep
  | AudioStep
  | RewardStep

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
