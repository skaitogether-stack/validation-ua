import { futureWill } from './future-will'
import { goingTo } from './going-to'
import { pastContinuous } from './past-continuous'
import { pastSimple } from './past-simple'
import { presentContinuous } from './present-continuous'
import { presentPerfect } from './present-perfect'
import { presentSimple } from './present-simple'
import type { Tense } from './types'

export type { Exercise, Skill, SkillKind, Tense, TimelineKind } from './types'

// Порядок вивчення: від простого до складного, кожен новий час — у порівнянні з уже відомим
export const tenses: Tense[] = [
  presentSimple,
  presentContinuous,
  pastSimple,
  futureWill,
  goingTo,
  pastContinuous,
  presentPerfect
]

export function getTense(id: string): Tense | undefined {
  return tenses.find(t => t.id === id)
}
