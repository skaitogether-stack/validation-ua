import type { ChoiceExercise, InputExercise, OrderExercise } from './types'

// Короткі конструктори вправ, щоб дані часів читалися як список завдань

// Вибір: перший варіант — правильний
export const c = (prompt: string, options: string[], explain: string): ChoiceExercise => ({
  type: 'choice',
  prompt,
  options,
  explain
})

export const i = (prompt: string, answers: string | string[], explain: string): InputExercise => ({
  type: 'input',
  prompt,
  answers: Array.isArray(answers) ? answers : [answers],
  explain
})

export const o = (answer: string, translation: string, explain: string): OrderExercise => ({
  type: 'order',
  answer,
  translation,
  explain
})
