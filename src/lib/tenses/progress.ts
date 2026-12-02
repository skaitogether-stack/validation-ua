'use client'

import { useMemo, useSyncExternalStore } from 'react'
import type { DiagnosticResults, SkillReview } from './check'

// Прогрес у часах англійської зберігаємо в браузері, як і в біології та географії: контент статичний

export interface TenseProgress {
  diagnostic?: { at: number; results: DiagnosticResults }
  skills?: Record<string, SkillReview>
}

const KEY = 'tenses-progress-v1'
const CHANGE_EVENT = 'tenses-progress-change'

function readRaw(): string {
  try {
    return localStorage.getItem(KEY) ?? '{}'
  } catch {
    return '{}'
  }
}

function parse(raw: string): Record<string, TenseProgress> {
  try {
    const value = JSON.parse(raw)
    return value && typeof value === 'object' ? value : {}
  } catch {
    return {}
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange)
  window.addEventListener(CHANGE_EVENT, onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(CHANGE_EVENT, onChange)
  }
}

export function useAllTensesProgress(): Record<string, TenseProgress> {
  const raw = useSyncExternalStore(subscribe, readRaw, () => '{}')
  return useMemo(() => parse(raw), [raw])
}

export function useTenseProgress(tenseId: string): TenseProgress {
  const all = useAllTensesProgress()
  return all[tenseId] ?? {}
}

function write(update: (all: Record<string, TenseProgress>) => void) {
  try {
    const all = parse(readRaw())
    update(all)
    localStorage.setItem(KEY, JSON.stringify(all))
    window.dispatchEvent(new Event(CHANGE_EVENT))
  } catch {
    // приватний режим або заблоковане сховище — просто не зберігаємо
  }
}

export function saveDiagnostic(tenseId: string, results: DiagnosticResults) {
  write(all => {
    all[tenseId] = { ...all[tenseId], diagnostic: { at: Date.now(), results } }
  })
}

export function saveSkillReview(tenseId: string, skillId: string, review: SkillReview) {
  write(all => {
    const tense = all[tenseId] ?? {}
    all[tenseId] = { ...tense, skills: { ...tense.skills, [skillId]: review } }
  })
}
