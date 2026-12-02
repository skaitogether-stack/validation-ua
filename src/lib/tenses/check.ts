import type { Exercise, Skill, Tense } from '../../data/tenses'

// Нормалізація відповіді: регістр, апострофи, розділові знаки й скорочення (don't = do not)
// не впливають на перевірку
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’‘`´ʼ]/g, "'")
    .replace(/[.!?,;:«»"]+/g, ' ')
    .replace(/\bwon't\b/g, 'will not')
    .replace(/\bcan't\b/g, 'can not')
    .replace(/\bcannot\b/g, 'can not')
    .replace(/n't\b/g, ' not')
    .replace(/'m\b/g, ' am')
    .replace(/'re\b/g, ' are')
    .replace(/'ve\b/g, ' have')
    .replace(/'ll\b/g, ' will')
    .replace(/\s+/g, ' ')
    .trim()
}

export function correctAnswer(ex: Exercise): string {
  if (ex.type === 'choice') return ex.options[0]
  if (ex.type === 'input') return ex.answers[0]
  return ex.answer
}

export function isCorrect(ex: Exercise, given: string): boolean {
  if (ex.type === 'choice') return given === ex.options[0]
  const accepted = ex.type === 'input' ? ex.answers : [ex.answer]
  const g = normalize(given)
  return g.length > 0 && accepted.some(a => normalize(a) === g)
}

// Слова для вправи «склади речення»: першу літеру робимо малою, щоб вона не підказувала початок
export function orderTokens(answer: string): string[] {
  const words = answer.split(/\s+/).filter(Boolean)
  if (words.length && !/^I('|$)/.test(words[0])) words[0] = words[0].toLowerCase()
  return words
}

export function shuffle<T>(items: T[]): T[] {
  const a = [...items]
  for (let k = a.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1))
    ;[a[k], a[j]] = [a[j], a[k]]
  }
  return a
}

// Перемішує, доки порядок не відрізнятиметься від правильного (якщо це можливо)
export function shuffleDifferent<T>(items: T[]): T[] {
  for (let attempt = 0; attempt < 10; attempt++) {
    const s = shuffle(items)
    if (s.some((x, k) => x !== items[k])) return s
  }
  return shuffle(items)
}

// ---------- Діагностика ----------

export type SkillStatus = 'ok' | 'gaps' | 'problem'

// [правильних, усього] → стан навички. 3 з 3 — засвоєно; половина й більше — прогалини; менше — проблема
export function skillStatus([correct, total]: [number, number]): SkillStatus {
  if (total === 0 || correct === total) return 'ok'
  return correct / total >= 0.5 ? 'gaps' : 'problem'
}

export interface DiagnosticItem {
  key: string
  skillId: string
  exercise: Exercise
}

export function diagnosticItems(tense: Tense): DiagnosticItem[] {
  return tense.skills.flatMap(skill =>
    skill.check.map((exercise, k) => ({ key: `${skill.id}:${k}`, skillId: skill.id, exercise }))
  )
}

export type DiagnosticResults = Record<string, [number, number]>

export function scoreDiagnostic(items: DiagnosticItem[], correctKeys: Set<string>): DiagnosticResults {
  const results: DiagnosticResults = {}
  for (const item of items) {
    const [c, t] = results[item.skillId] ?? [0, 0]
    results[item.skillId] = [c + (correctKeys.has(item.key) ? 1 : 0), t + 1]
  }
  return results
}

// План навчання: лише навички з помилками, у порядку теми (від значення й форми до контрасту)
export function learningPlan(tense: Tense, results: DiagnosticResults): Skill[] {
  return tense.skills.filter(skill => results[skill.id] && skillStatus(results[skill.id]) !== 'ok')
}

// ---------- Інтервальне повторення ----------

const DAY = 24 * 60 * 60 * 1000
export const REVIEW_DAYS = [1, 3, 7, 14, 30]

export interface SkillReview {
  stage: number // скільки разів поспіль навичку успішно повторено
  due: number // коли повторити (мс)
  at: number // останнє заняття (мс)
}

// Після тренування чи повторення: без помилок — інтервал зростає, з помилками — починаємо спочатку
export function nextReview(prev: SkillReview | undefined, mistakes: number, now: number): SkillReview {
  const stage = mistakes > 1 || !prev ? 0 : Math.min(prev.stage + 1, REVIEW_DAYS.length - 1)
  return { stage, due: now + REVIEW_DAYS[stage] * DAY, at: now }
}

export function isDue(review: SkillReview | undefined, now: number): boolean {
  return !!review && now >= review.due
}

export function daysUntil(review: SkillReview, now: number): number {
  return Math.max(0, Math.ceil((review.due - now) / DAY))
}
