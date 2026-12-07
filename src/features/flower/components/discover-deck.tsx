import { Heart, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { MenuProduct } from '@/api/types'
import { Button } from '@/components/ui/button'
import { SwipeCard, type SwipeDirection } from '@/features/flower/components/swipe-card'
import { useCartStore } from '@/stores/cart-store'

/** Matches the card's fly-out transition. */
const EXIT_MS = 200

interface DiscoverDeckProps {
  /** Products not decided yet; the first is on top. Must not be empty. */
  products: MenuProduct[]
  onDecided: (productId: string) => void
}

/** Tinder-style stack: swipe right (or the heart) adds to the cart, left (or the cross) skips. */
export function DiscoverDeck({ products, onDecided }: DiscoverDeckProps) {
  const addItem = useCartStore((state) => state.addItem)
  const [exit, setExit] = useState<{ id: string; direction: SwipeDirection } | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const timer = useRef<number | undefined>(undefined)
  const top = products[0]
  const leaving = exit?.id === top.id

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function decide(direction: SwipeDirection) {
    if (leaving) return
    // Added right away, so leaving this screen during the animation can't lose it.
    if (direction === 'right') {
      addItem({ productId: top.id, name: top.name, price: top.price })
    }
    setAnnouncement(direction === 'right' ? `Đã thêm ${top.name} vào giỏ` : `Đã bỏ qua ${top.name}`)
    setExit({ id: top.id, direction })
    timer.current = window.setTimeout(() => {
      setExit(null)
      onDecided(top.id)
    }, EXIT_MS)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <div className="relative min-h-0 flex-1">
        {/* The next card is drawn first so it sits under the top one (and its photo is preloaded). */}
        {products
          .slice(0, 2)
          .reverse()
          .map((product) => (
            <SwipeCard
              key={product.id}
              product={product}
              active={product.id === top.id}
              exit={exit?.id === product.id ? exit.direction : null}
              onSwipe={decide}
            />
          ))}
      </div>
      <div className="flex justify-center gap-8">
        <Button
          variant="outline"
          className="size-16 rounded-full text-destructive shadow-md"
          aria-label={`Bỏ qua ${top.name}`}
          disabled={leaving}
          onClick={() => decide('left')}
        >
          <X className="size-8" />
        </Button>
        <Button
          className="size-16 rounded-full shadow-md"
          aria-label={`Thêm ${top.name} vào giỏ`}
          disabled={leaving}
          onClick={() => decide('right')}
        >
          <Heart className="size-8" />
        </Button>
      </div>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </div>
  )
}
