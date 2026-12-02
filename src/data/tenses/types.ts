// Розділ «Часи англійської мови»: кожен час поділено на навички (форма, правопис, значення, контраст).
// Діагностика перевіряє кожну навичку кількома питаннями — і план навчання складається лише з тих,
// де є помилки. Тип навички визначає метод: значення вчимо через часову шкалу, форму — через
// «конструктор» речення, правопис — через правила і письмо, контраст — через змішані вправи.

export type SkillKind = 'form' | 'spelling' | 'meaning' | 'contrast'

// Вибір відповіді: options[0] — правильна, на екрані варіанти перемішуються
export interface ChoiceExercise {
  type: 'choice'
  prompt: string
  options: string[]
  explain: string
}

// Вписати відповідь: приймаємо будь-який з answers (без урахування регістру й крапки в кінці,
// скорочення don't = do not тощо вважаємо однаковими)
export interface InputExercise {
  type: 'input'
  prompt: string
  answers: string[]
  explain: string
}

// Скласти речення зі слів: answer — правильний порядок, слова на екрані перемішуються
export interface OrderExercise {
  type: 'order'
  answer: string
  translation: string
  explain: string
}

export type Exercise = ChoiceExercise | InputExercise | OrderExercise

export interface Example {
  en: string
  ua: string
}

export interface Skill {
  id: string
  kind: SkillKind
  title: string
  // Що означають помилки в цій навичці — показуємо в результатах діагностики
  problem: string
  rule: {
    text: string[]
    // Формула з кольоровими частинами: {s|підмет} {a|допоміжне} {v|дієслово} {e|закінчення} {x|маркер}
    formula?: string[]
    examples: Example[]
    trap?: string
  }
  // Гра без гаджетів для занять з батьками
  game: string
  // Питання діагностики (3 на навичку)
  check: Exercise[]
  // Тренування до 100%
  exercises: Exercise[]
}

export type TimelineKind = 'habit' | 'now' | 'past' | 'past-progress' | 'future' | 'plan' | 'perfect'

export interface Tense {
  id: string
  title: string
  ua: string
  symbol: string
  level: string
  tagline: string
  timeline: TimelineKind
  when: string[]
  markers: string[]
  forms: { label: string; formula: string; example: string }[]
  skills: Skill[]
}
