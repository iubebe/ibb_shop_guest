import { Plus } from 'lucide-react'
import type { MenuProduct } from '@/api/types'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { FlowerImage } from '@/features/flower/components/flower-image'
import { formatPrice } from '@/features/menu/format-price'
import { useCartStore } from '@/stores/cart-store'

interface FlowerDetailSheetProps {
  product: MenuProduct
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** One flower, large, with its price and add button. */
export function FlowerDetailSheet({ product, open, onOpenChange }: FlowerDetailSheetProps) {
  const addItem = useCartStore((state) => state.addItem)
  const quantity = useCartStore(
    (state) => state.items.find((i) => i.productId === product.id)?.quantity ?? 0,
  )

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="mx-auto max-h-[90svh] w-full max-w-md gap-0 overflow-y-auto rounded-t-2xl pb-[env(safe-area-inset-bottom)]"
      >
        <SheetHeader className="pr-12">
          <SheetTitle className="text-lg leading-snug">{product.name}</SheetTitle>
          <SheetDescription className="text-base font-semibold text-foreground">
            {formatPrice(product.price)}
          </SheetDescription>
        </SheetHeader>
        <div className="aspect-4/5 max-h-[55svh] w-full shrink-0">
          <FlowerImage src={product.imageUrl} alt={product.name} loading="eager" />
        </div>
        <div className="p-4">
          <Button
            className="min-h-11 w-full text-base"
            onClick={() => addItem({ productId: product.id, name: product.name, price: product.price })}
          >
            <Plus data-icon="inline-start" />
            {quantity > 0 ? `Thêm nữa (${quantity})` : 'Thêm vào giỏ'}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
