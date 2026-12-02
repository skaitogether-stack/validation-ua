'use client'

import { useState } from 'react'
import type { Exercise } from '../../data/tenses'
import { correctAnswer, isCorrect, orderTokens, shuffle, shuffleDifferent } from '../../lib/tenses/check'

export type ExerciseMode = 'test' | 'practice'

interface Props {
  exercise: Exercise
  mode: ExerciseMode
  label?: string
  onDone: (correct: boolean, given: string) => void
}

function Prompt({ text }: { text: string }) {
  // Пропуск ___ виділяємо, щоб було видно, куди вставляти відповідь
  const parts = text.split('___')
  return (
    <p className="text-lg font-semibold text-gray-900">
      {parts.map((part, k) => (
        <span key={k}>
          {part}
          {k < parts.length - 1 && <span className="mx-1 inline-block min-w-12 border-b-2 border-indigo-400 align-baseline">&nbsp;</span>}
        </span>
      ))}
    </p>
  )
}

export function ExerciseView({ exercise, mode, label, onDone }: Props) {
  const [result, setResult] = useState<{ correct: boolean; given: string } | null>(null)

  const submit = (given: string) => {
    if (result) return
    const correct = isCorrect(exercise, given)
    if (mode === 'test') onDone(correct, given)
    else setResult({ correct, given })
  }

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      {label && <div className="mb-2 text-xs font-bold uppercase tracking-wide text-indigo-600">{label}</div>}

      {exercise.type === 'choice' && <ChoiceBody exercise={exercise} locked={!!result} given={result?.given} onSubmit={submit} />}
      {exercise.type === 'input' && <InputBody exercise={exercise} locked={!!result} onSubmit={submit} />}
      {exercise.type === 'order' && <OrderBody exercise={exercise} locked={!!result} onSubmit={submit} />}

      {mode === 'test' && !result && (
        <button onClick={() => onDone(false, '')} className="mt-4 text-sm font-semibold text-gray-400 hover:text-gray-600">
          🤷 Не знаю — пропустити
        </button>
      )}

      {result && (
        <div className={`mt-4 rounded-xl p-4 ${result.correct ? 'bg-emerald-50' : 'bg-rose-50'}`}>
          <div className={`font-bold ${result.correct ? 'text-emerald-700' : 'text-rose-700'}`}>
            {result.correct ? '✅ Правильно!' : '❌ Не зовсім'}
          </div>
          {!result.correct && (
            <div className="mt-1 text-gray-800">
              Правильно: <span className="font-semibold">{correctAnswer(exercise)}</span>
            </div>
          )}
          <div className="mt-1 text-sm text-gray-700">{exercise.explain}</div>
          {!result.correct && <div className="mt-1 text-xs text-gray-500">Це завдання повториться трохи згодом.</div>}
          <button
            autoFocus
            onClick={() => onDone(result.correct, result.given)}
            className="mt-3 rounded-xl bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700"
          >
            Далі →
          </button>
        </div>
      )}
    </div>
  )
}

function ChoiceBody({
  exercise,
  locked,
  given,
  onSubmit
}: {
  exercise: Extract<Exercise, { type: 'choice' }>
  locked: boolean
  given?: string
  onSubmit: (given: string) => void
}) {
  const [options] = useState(() => shuffle(exercise.options))
  return (
    <>
      <Prompt text={exercise.prompt} />
      <div className="mt-4 grid gap-2">
        {options.map(option => {
          const isRight = option === exercise.options[0]
          const style = !locked
            ? 'border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
            : isRight
              ? 'border-emerald-400 bg-emerald-50'
              : option === given
                ? 'border-rose-400 bg-rose-50'
                : 'border-gray-100 opacity-60'
          return (
            <button
              key={option}
              disabled={locked}
              onClick={() => onSubmit(option)}
              className={`rounded-xl border-2 px-4 py-3 text-left font-medium text-gray-800 transition-colors ${style}`}
            >
              {option}
            </button>
          )
        })}
      </div>
    </>
  )
}

function InputBody({
  exercise,
  locked,
  onSubmit
}: {
  exercise: Extract<Exercise, { type: 'input' }>
  locked: boolean
  onSubmit: (given: string) => void
}) {
  const [value, setValue] = useState('')
  return (
    <form
      onSubmit={e => {
        e.preventDefault()
        if (value.trim()) onSubmit(value)
      }}
    >
      <Prompt text={exercise.prompt} />
      <div className="mt-4 flex gap-2">
        <input
          autoFocus
          value={value}
          disabled={locked}
          onChange={e => setValue(e.target.value)}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          placeholder="Впиши відповідь"
          className="min-w-0 flex-1 rounded-xl border-2 border-gray-200 px-4 py-3 text-lg focus:border-indigo-400 focus:outline-none disabled:bg-gray-50"
        />
        {!locked && (
          <button type="submit" disabled={!value.trim()} className="rounded-xl bg-indigo-600 px-4 font-semibold text-white disabled:opacity-40">
            OK
          </button>
        )}
      </div>
    </form>
  )
}

function OrderBody({
  exercise,
  locked,
  onSubmit
}: {
  exercise: Extract<Exercise, { type: 'order' }>
  locked: boolean
  onSubmit: (given: string) => void
}) {
  const [tokens] = useState(() => {
    const words = orderTokens(exercise.answer)
    return shuffleDifferent(words.map((word, id) => ({ id, word })))
  })
  const [picked, setPicked] = useState<number[]>([])
  const sentence = picked.map(id => tokens.find(t => t.id === id)!.word)
  const isQuestion = /^(do|does|did|is|are|am|was|were|will|have|has|what|where|when|why|how|who)\b/i.test(exercise.answer)

  return (
    <>
      <p className="text-sm font-semibold text-gray-500">Склади речення зі слів:</p>
      <p className="text-lg font-semibold text-gray-900">«{exercise.translation}»</p>
      <div className="mt-3 min-h-14 rounded-xl border-2 border-dashed border-gray-200 p-2">
        <div className="flex flex-wrap gap-2">
          {picked.map(id => (
            <button
              key={id}
              disabled={locked}
              onClick={() => setPicked(picked.filter(p => p !== id))}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 font-medium text-white"
            >
              {tokens.find(t => t.id === id)!.word}
            </button>
          ))}
          {picked.length > 0 && <span className="self-center text-lg font-bold text-gray-400">{isQuestion ? '?' : '.'}</span>}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {tokens
          .filter(t => !picked.includes(t.id))
          .map(t => (
            <button
              key={t.id}
              disabled={locked}
              onClick={() => setPicked([...picked, t.id])}
              className="rounded-lg border-2 border-gray-200 bg-white px-3 py-1.5 font-medium text-gray-800 hover:border-indigo-300"
            >
              {t.word}
            </button>
          ))}
      </div>
      {!locked && (
        <button
          disabled={picked.length !== tokens.length}
          onClick={() => onSubmit(sentence.join(' '))}
          className="mt-4 rounded-xl bg-indigo-600 px-5 py-2 font-semibold text-white disabled:opacity-40"
        >
          Перевірити
        </button>
      )}
    </>
  )
}
