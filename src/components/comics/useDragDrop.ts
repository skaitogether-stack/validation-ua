'use client'

import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'

// Перетягування пальцем або мишею: елемент тягнеться за вказівником, а при відпусканні
// перевіряємо, над якою ціллю він опинився. Торкання без руху — onTap
export function useDragDrop(onDrop: (target: string) => void, onTap?: () => void) {
  const [drag, setDrag] = useState<{ x: number; y: number; dx: number; dy: number } | null>(null)
  const [hover, setHover] = useState<string | null>(null)
  const targets = useRef<Record<string, HTMLElement | null>>({})

  const targetAt = (x: number, y: number) =>
    Object.keys(targets.current).find(id => {
      const r = targets.current[id]?.getBoundingClientRect()
      return r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
    }) ?? null

  const handlers = {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if ((e.target as HTMLElement).closest('button')) return
      e.currentTarget.setPointerCapture(e.pointerId)
      setDrag({ x: e.clientX, y: e.clientY, dx: 0, dy: 0 })
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      if (!drag) return
      setDrag({ ...drag, dx: e.clientX - drag.x, dy: e.clientY - drag.y })
      setHover(targetAt(e.clientX, e.clientY))
    },
    onPointerUp(e: PointerEvent<HTMLElement>) {
      if (!drag) return
      const target = targetAt(e.clientX, e.clientY)
      const moved = Math.abs(drag.dx) + Math.abs(drag.dy) > 10
      setDrag(null)
      setHover(null)
      if (target) onDrop(target)
      else if (!moved) onTap?.()
    },
    onPointerCancel() {
      setDrag(null)
      setHover(null)
    }
  }

  const style: CSSProperties | undefined = drag
    ? { transform: `translate(${drag.dx}px, ${drag.dy}px) rotate(${drag.dx / 20}deg)`, zIndex: 30 }
    : undefined

  // ref-колбек для цілі, куди можна кинути елемент
  const target = (id: string) => (el: HTMLElement | null) => {
    targets.current[id] = el
  }

  return { dragging: !!drag, hover, handlers, style, target }
}
