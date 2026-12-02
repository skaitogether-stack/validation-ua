import { describe, expect, it } from 'vitest'
import { tenses } from '../../data/tenses'
import type { Exercise } from '../../data/tenses'
import {
  diagnosticItems,
  isCorrect,
  learningPlan,
  nextReview,
  normalize,
  orderTokens,
  REVIEW_DAYS,
  scoreDiagnostic,
  skillStatus
} from './check'

const DAY = 24 * 60 * 60 * 1000

describe('normalize', () => {
  it('ігнорує регістр, крапку й зайві пробіли', () => {
    expect(normalize('  She   Plays tennis. ')).toBe('she plays tennis')
  })
  it('прирівнює скорочення до повних форм', () => {
    expect(normalize("She doesn't like it")).toBe(normalize('She does not like it'))
    expect(normalize("I won't forget")).toBe(normalize('I will not forget'))
    expect(normalize("I'm not crying")).toBe(normalize('I am not crying'))
    expect(normalize("They've gone")).toBe(normalize('They have gone'))
  })
  it('розуміє типографський апостроф', () => {
    expect(normalize('don’t')).toBe('do not')
  })
})

describe('isCorrect', () => {
  const input: Exercise = { type: 'input', prompt: '', answers: ["doesn't like"], explain: '' }
  const choice: Exercise = { type: 'choice', prompt: '', options: ['plays', 'play'], explain: '' }
  const order: Exercise = { type: 'order', answer: 'Where do you live', translation: '', explain: '' }

  it('приймає повну форму замість скорочення', () => {
    expect(isCorrect(input, 'does not like')).toBe(true)
    expect(isCorrect(input, 'Doesn’t like.')).toBe(true)
    expect(isCorrect(input, 'like')).toBe(false)
    expect(isCorrect(input, '')).toBe(false)
  })
  it('для вибору правильний — перший варіант', () => {
    expect(isCorrect(choice, 'plays')).toBe(true)
    expect(isCorrect(choice, 'play')).toBe(false)
  })
  it('для складання речення порівнює без урахування регістру', () => {
    expect(isCorrect(order, orderTokens('Where do you live').join(' '))).toBe(true)
    expect(isCorrect(order, 'do where you live')).toBe(false)
  })
})

describe('orderTokens', () => {
  it('робить першу літеру малою, крім I', () => {
    expect(orderTokens('Where do you live')[0]).toBe('where')
    expect(orderTokens("I don't know")[0]).toBe('I')
  })
})

describe('діагностика', () => {
  it('визначає стан навички', () => {
    expect(skillStatus([3, 3])).toBe('ok')
    expect(skillStatus([2, 3])).toBe('gaps')
    expect(skillStatus([1, 3])).toBe('problem')
    expect(skillStatus([0, 3])).toBe('problem')
  })

  it('план містить лише навички з помилками в порядку теми', () => {
    const tense = tenses[0]
    const items = diagnosticItems(tense)
    const wrongSkills = new Set([tense.skills[3].id, tense.skills[1].id])
    const correct = new Set(items.filter(it => !wrongSkills.has(it.skillId)).map(it => it.key))
    const results = scoreDiagnostic(items, correct)
    expect(learningPlan(tense, results).map(s => s.id)).toEqual([tense.skills[1].id, tense.skills[3].id])
  })

  it('усі правильні — план порожній', () => {
    const tense = tenses[2]
    const items = diagnosticItems(tense)
    const results = scoreDiagnostic(items, new Set(items.map(it => it.key)))
    expect(learningPlan(tense, results)).toEqual([])
  })
})

describe('інтервальне повторення', () => {
  const now = 1_000_000
  it('перше тренування — повтор через 1 день', () => {
    expect(nextReview(undefined, 0, now)).toEqual({ stage: 0, due: now + DAY, at: now })
  })
  it('без помилок інтервал зростає, з помилками — скидається', () => {
    const r1 = nextReview({ stage: 0, due: 0, at: 0 }, 0, now)
    expect(r1.stage).toBe(1)
    expect(r1.due).toBe(now + REVIEW_DAYS[1] * DAY)
    expect(nextReview({ stage: 3, due: 0, at: 0 }, 2, now).stage).toBe(0)
    expect(nextReview({ stage: 4, due: 0, at: 0 }, 0, now).stage).toBe(4)
  })
})

describe('дані часів', () => {
  it('кожна навичка має 3 питання діагностики й достатньо вправ', () => {
    for (const tense of tenses) {
      const ids = tense.skills.map(s => s.id)
      expect(new Set(ids).size, tense.id).toBe(ids.length)
      for (const skill of tense.skills) {
        expect(skill.check.length, `${tense.id}/${skill.id}`).toBe(3)
        expect(skill.exercises.length, `${tense.id}/${skill.id}`).toBeGreaterThanOrEqual(6)
      }
    }
  })

  it('варіанти вибору не повторюються, відповіді не порожні', () => {
    for (const tense of tenses) {
      for (const skill of tense.skills) {
        for (const ex of [...skill.check, ...skill.exercises]) {
          const where = `${tense.id}/${skill.id}: ${ex.type === 'order' ? ex.answer : ex.prompt}`
          if (ex.type === 'choice') {
            expect(ex.options.length, where).toBeGreaterThanOrEqual(2)
            expect(new Set(ex.options).size, where).toBe(ex.options.length)
          } else if (ex.type === 'input') {
            expect(ex.answers.every(a => normalize(a).length > 0), where).toBe(true)
          } else {
            expect(orderTokens(ex.answer).length, where).toBeGreaterThanOrEqual(3)
            expect(/[.?!]$/.test(ex.answer), where).toBe(false)
          }
        }
      }
    }
  })
})
