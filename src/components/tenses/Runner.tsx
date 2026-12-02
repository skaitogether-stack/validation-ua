'use client'

import { useRef, useState } from 'react'
import type { Exercise } from '../../data/tenses'
import { ExerciseView, type ExerciseMode } from './ExerciseView'

export interface RunItem {
  key: string
  exercise: Exercise
  label?: string
}

export interface RunSummary {
  correctKeys: Set<string> // правильно з першої спроби
  answers: Record<string, string>
  mistakes: number
}

// Проходження набору вправ.
// test — кожне питання один раз, без підказок (діагностика).
// practice — одразу пояснення, а помилкові завдання повертаються в кінець черги, доки не будуть розв’язані.
export function Runner({ items, mode, onFinish }: { items: RunItem[]; mode: ExerciseMode; onFinish: (s: RunSummary) => void }) {
  const [queue, setQueue] = useState(items)
  const [attempt, setAttempt] = useState(0)
  const correctKeys = useRef(new Set<string>())
  const failedKeys = useRef(new Set<string>())
  const answers = useRef<Record<string, string>>({})
  const [solved, setSolved] = useState(0)

  const current = queue[0]
  if (!current) return null

  const handle = (correct: boolean, given: string) => {
    const firstTry = !(current.key in answers.current)
    if (firstTry) answers.current[current.key] = given
    if (correct && firstTry) correctKeys.current.add(current.key)
    if (!correct) failedKeys.current.add(current.key)

    let rest = queue.slice(1)
    if (mode === 'practice' && !correct) {
      // повертаємо через 2–3 завдання, щоб це було саме пригадування, а не копіювання щойно побаченого
      const at = Math.min(rest.length, 3)
      rest = [...rest.slice(0, at), current, ...rest.slice(at)]
    }
    const nowSolved = mode === 'test' || correct ? solved + 1 : solved
    setSolved(nowSolved)
    setAttempt(attempt + 1)
    if (rest.length === 0) {
      onFinish({ correctKeys: correctKeys.current, answers: answers.current, mistakes: failedKeys.current.size })
      return
    }
    setQueue(rest)
  }

  const percent = Math.round((solved / items.length) * 100)

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-gray-100">
          <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${percent}%` }} />
        </div>
        <span className="text-sm font-semibold text-gray-500">
          {solved} / {items.length}
        </span>
      </div>
      <ExerciseView key={`${current.key}-${attempt}`} exercise={current.exercise} mode={mode} label={current.label} onDone={handle} />
    </div>
  )
}
