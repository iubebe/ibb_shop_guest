import { ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatPrice } from '@/features/menu/format-price'
import { CartPanel } from '@/features/nav/cart-panel'
import { OrdersPanel } from '@/features/orders/orders-panel'
import { selectCartCount, selectCartTotal, useCartStore } from '@/stores/cart-store'

/** Floating button, shown while the cart has items, that opens the cart and the orders in a bottom sheet. */
export function CheckoutButton({ tableName }: { tableName: string }) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('cart')
  const count = useCartStore(selectCartCount)
  const total = useCartStore(selectCartTotal)

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        // Opening always starts on the cart, even if the orders were looked at last.
        if (next) setTab('cart')
        setOpen(next)
      }}
    >
      {/* Only the button is hidden: the sheet stays mounted to show the order just placed. */}
      {count > 0 && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-md px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <SheetTrigger
            render={<Button className="pointer-events-auto h-14 w-full justify-between rounded-full px-5 text-base shadow-lg" />}
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="size-5" aria-hidden />
              Thanh toán ({count})
            </span>
            <span className="font-semibold">{formatPrice(total)}</span>
          </SheetTrigger>
        </div>
      )}
      <SheetContent
        side="bottom"
        className="mx-auto max-h-[85svh] w-full max-w-md overflow-y-auto rounded-t-2xl pb-[env(safe-area-inset-bottom)]"
      >
        <SheetHeader>
          <SheetTitle className="text-lg">Giỏ hoa của bạn</SheetTitle>
          <SheetDescription>{tableName}</SheetDescription>
        </SheetHeader>
        <div className="px-4 pb-4">
          <Tabs value={tab} onValueChange={(value) => setTab(String(value))}>
            <TabsList className="w-full gap-2 group-data-horizontal/tabs:h-12">
              <TabsTrigger value="cart">Giỏ hàng</TabsTrigger>
              <TabsTrigger value="orders">Đơn hàng</TabsTrigger>
            </TabsList>
            <TabsContent value="cart">
              <CartPanel submitLabel="Đặt hoa" onOrdered={() => setTab('orders')} />
            </TabsContent>
            <TabsContent value="orders">
              <OrdersPanel />
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  )
}
