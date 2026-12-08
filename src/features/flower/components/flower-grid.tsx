import { useState } from 'react'
import type { MenuProduct } from '@/api/types'
import { FlowerDetailSheet } from '@/features/flower/components/flower-detail-sheet'
import { FlowerImage } from '@/features/flower/components/flower-image'
import { formatPrice } from '@/features/menu/format-price'
import { useCartStore } from '@/stores/cart-store'

/** Instagram-profile-style grid of photos; tapping one opens it large. */
export function FlowerGrid({ products }: { products: MenuProduct[] }) {
  const items = useCartStore((state) => state.items)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  // Kept apart from the id so the sheet still has content while it animates out.
  const [open, setOpen] = useState(false)
  const selected = products.find((p) => p.id === selectedId)

  return (
    <>
      <ul className="grid grid-cols-3 gap-0.5">
        {products.map((product) => {
          const quantity = items.find((i) => i.productId === product.id)?.quantity ?? 0
          return (
            <li key={product.id}>
              <button
                type="button"
                aria-label={`${product.name}, ${formatPrice(product.price)}${quantity > 0 ? `, ${quantity} trong giỏ` : ''}`}
                className="relative block aspect-square w-full overflow-hidden transition-opacity focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset active:opacity-70"
                onClick={() => {
                  setSelectedId(product.id)
                  setOpen(true)
                }}
              >
                <FlowerImage src={product.imageUrl} alt="" />
                {quantity > 0 && (
                  <span className="absolute top-1 right-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground">
                    {quantity}
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
      {selected && <FlowerDetailSheet product={selected} open={open} onOpenChange={setOpen} />}
    </>
  )
}
