'use client'

import { useMemo, useSyncExternalStore } from 'react'

// Прогрес коміксів зберігаємо в браузері, як і прогрес часів: { tenseId: { episodeId: результат } }

export interface EpisodeResult {
  stars: number
  mistakes: number
  at: number
}

type ComicsProgress = Record<string, Record<string, EpisodeResult>>

const KEY = 'comics-progress-v1'
const CHANGE_EVENT = 'comics-progress-change'

function readRaw(): string {
  try {
    return localStorage.getItem(KEY) ?? '{}'
  } catch {
    return '{}'
  }
}

function parse(raw: string): ComicsProgress {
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

export function useComicProgress(tenseId: string): Record<string, EpisodeResult> {
  const raw = useSyncExternalStore(subscribe, readRaw, () => '{}')
  return useMemo(() => parse(raw)[tenseId] ?? {}, [raw, tenseId])
}

// 0–1 помилка — 3 зірки, до 4 — 2 зірки, більше — 1 зірка
export function starsFor(mistakes: number): number {
  if (mistakes <= 1) return 3
  if (mistakes <= 4) return 2
  return 1
}

export function saveEpisode(tenseId: string, episodeId: string, mistakes: number) {
  try {
    const all = parse(readRaw())
    const prev = all[tenseId]?.[episodeId]
    const stars = starsFor(mistakes)
    all[tenseId] = {
      ...all[tenseId],
      // зберігаємо найкращий результат, щоб повторне проходження не забирало зірки
      [episodeId]: prev && prev.stars > stars ? { ...prev, at: Date.now() } : { stars, mistakes, at: Date.now() }
    }
    localStorage.setItem(KEY, JSON.stringify(all))
    window.dispatchEvent(new Event(CHANGE_EVENT))
  } catch {
    // приватний режим — не зберігаємо
  }
}
