import { useRef, useState, type PointerEvent } from 'react'
import type { MenuProduct } from '@/api/types'
import { FlowerImage } from '@/features/flower/components/flower-image'
import { formatPrice } from '@/features/menu/format-price'
import { cn } from '@/lib/utils'

export type SwipeDirection = 'left' | 'right'

/** Drag distance (px) that counts as a decision. */
const SWIPE_DISTANCE = 96
/** A quick flick decides with less distance: minimum px and px per ms. */
const FLICK_DISTANCE = 32
const FLICK_SPEED = 0.5

interface SwipeCardProps {
  product: MenuProduct
  /** Only the top card of the stack reacts to touch. */
  active: boolean
  /** Set once decided: the card flies out to this side. */
  exit: SwipeDirection | null
  onSwipe: (direction: SwipeDirection) => void
}

export function SwipeCard({ product, active, exit, onSwipe }: SwipeCardProps) {
  const start = useRef<{ pointerId: number; x: number; y: number; at: number } | null>(null)
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null)
  const interactive = active && !exit

  function onPointerDown(e: PointerEvent<HTMLElement>) {
    if (!interactive || start.current || e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    start.current = { pointerId: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp }
    setDrag({ x: 0, y: 0 })
  }

  function onPointerMove(e: PointerEvent) {
    const from = start.current
    if (from?.pointerId !== e.pointerId) return
    setDrag({ x: e.clientX - from.x, y: e.clientY - from.y })
  }

  function release(e: PointerEvent, cancelled: boolean) {
    const from = start.current
    if (from?.pointerId !== e.pointerId) return
    start.current = null
    setDrag(null)
    if (cancelled) return

    const x = e.clientX - from.x
    const distance = Math.abs(x)
    const flick = distance >= FLICK_DISTANCE && distance / (e.timeStamp - from.at) >= FLICK_SPEED
    if (distance >= SWIPE_DISTANCE || flick) onSwipe(x > 0 ? 'right' : 'left')
  }

  const x = drag?.x ?? 0
  const transform = exit
    ? `translateX(${exit === 'right' ? 130 : -130}%) rotate(${exit === 'right' ? 18 : -18}deg)`
    : drag
      ? `translate(${drag.x}px, ${drag.y * 0.3}px) rotate(${drag.x / 20}deg)`
      : undefined
  const addOpacity = exit === 'right' ? 1 : Math.min(Math.max(x / SWIPE_DISTANCE, 0), 1)
  const skipOpacity = exit === 'left' ? 1 : Math.min(Math.max(-x / SWIPE_DISTANCE, 0), 1)

  return (
    <article
      aria-hidden={!active}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(e) => release(e, false)}
      onPointerCancel={(e) => release(e, true)}
      style={{ transform }}
      className={cn(
        'absolute inset-0 touch-none overflow-hidden rounded-2xl border bg-card shadow-lg select-none',
        !drag && 'transition-transform duration-200 motion-reduce:transition-none',
        interactive && 'cursor-grab active:cursor-grabbing',
        !active && 'scale-95',
      )}
    >
      <FlowerImage src={product.imageUrl} alt={product.name} loading="eager" />
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-4 pt-16 pb-4 text-white">
        <h2 className="text-xl leading-snug font-semibold">{product.name}</h2>
        <p className="text-lg">{formatPrice(product.price)}</p>
      </div>
      <span
        aria-hidden
        style={{ opacity: addOpacity }}
        className="absolute top-4 left-4 -rotate-12 rounded-lg bg-primary px-3 py-1 text-lg font-bold text-primary-foreground"
      >
        Thêm vào giỏ
      </span>
      <span
        aria-hidden
        style={{ opacity: skipOpacity }}
        className="absolute top-4 right-4 rotate-12 rounded-lg border-2 border-destructive bg-background px-3 py-1 text-lg font-bold text-destructive"
      >
        Bỏ qua
      </span>
    </article>
  )
}
