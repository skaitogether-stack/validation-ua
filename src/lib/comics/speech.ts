'use client'

import { useSyncExternalStore } from 'react'

// Озвучка коміксу через Web Speech API: англійські репліки — англійським голосом,
// українські підказки — лише якщо в системі є український голос (інакше їх краще не читати зовсім)

const VOICE_KEY = 'comic-voice'
const VOICE_EVENT = 'comic-voice-change'

function clean(text: string): string {
  return text
    .replace(/_{2,}/g, ' … ')
    .replace(/•/g, ' ')
    .replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function pickVoice(lang: string): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices()
  const prefix = lang.slice(0, 2)
  return voices.find(v => v.lang === lang) ?? voices.find(v => v.lang.replace('_', '-').startsWith(prefix))
}

export interface SpeechPart {
  text: string
  lang: 'en' | 'uk'
}

export function speak(parts: SpeechPart[] | string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  const list = typeof parts === 'string' ? [{ text: parts, lang: 'en' as const }] : parts
  const synth = window.speechSynthesis
  synth.cancel()
  for (const part of list) {
    const text = clean(part.text)
    if (!text) continue
    const lang = part.lang === 'en' ? 'en-US' : 'uk-UA'
    const voice = pickVoice(lang)
    if (part.lang === 'uk' && !voice) continue
    const u = new SpeechSynthesisUtterance(text)
    u.lang = lang
    if (voice) u.voice = voice
    u.rate = part.lang === 'en' ? 0.85 : 1
    synth.speak(u)
  }
}

export function stopSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel()
}

// Чи озвучувати кадри автоматично (кнопка 🔊 на кожній репліці працює завжди)
function subscribe(onChange: () => void) {
  window.addEventListener(VOICE_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(VOICE_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

function readVoice(): boolean {
  try {
    return localStorage.getItem(VOICE_KEY) !== 'off'
  } catch {
    return true
  }
}

export function useAutoVoice(): [boolean, (on: boolean) => void] {
  const on = useSyncExternalStore(subscribe, readVoice, () => true)
  const set = (value: boolean) => {
    try {
      localStorage.setItem(VOICE_KEY, value ? 'on' : 'off')
    } catch {
      // сховище недоступне — налаштування просто не збережеться
    }
    if (!value) stopSpeech()
    window.dispatchEvent(new Event(VOICE_EVENT))
  }
  return [on, set]
}
