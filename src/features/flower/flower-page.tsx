import { Flower2, LayoutList } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useMenu } from '@/api/hooks/use-menu'
import { useTable } from '@/api/hooks/use-table'
import type { MenuProduct } from '@/api/types'
import { Button } from '@/components/ui/button'
import { CheckoutButton } from '@/features/flower/components/checkout-button'
import { DiscoverDeck } from '@/features/flower/components/discover-deck'
import { FlowerGrid } from '@/features/flower/components/flower-grid'
import { useTableStore } from '@/stores/table-store'

function Message({ title, hint, onRetry }: { title: string; hint?: string; onRetry?: () => void }) {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col items-center justify-center gap-3 px-4 text-center">
      <Flower2 className="size-10 text-muted-foreground" aria-hidden />
      <p className="text-base font-medium">{title}</p>
      {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
      {onRetry && (
        <Button className="min-h-11" onClick={onRetry}>
          Thử lại
        </Button>
      )}
    </main>
  )
}

function Header({ title, subtitle, action }: { title: string; subtitle: string; action: ReactNode }) {
  return (
    <header className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <h1 className="truncate text-xl font-semibold">{title}</h1>
        <p className="truncate text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {action}
    </header>
  )
}

function Catalogue({ title, tableName, products }: { title: string; tableName: string; products: MenuProduct[] }) {
  const [mode, setMode] = useState<'discover' | 'list'>('discover')
  // Ids rather than an index, so a menu refetch can't shift which card is next.
  const [seen, setSeen] = useState<ReadonlySet<string>>(() => new Set())
  const remaining = products.filter((p) => !seen.has(p.id))
  const finished = remaining.length === 0
  // Reaching the end of the deck lands on the list.
  const showList = mode === 'list' || finished

  function discover() {
    if (finished) setSeen(new Set())
    setMode('discover')
    window.scrollTo(0, 0)
  }

  if (!showList) {
    return (
      <main className="mx-auto flex h-svh w-full max-w-md flex-col gap-6 overflow-hidden px-4 pt-3 pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
        <Header
          title={title}
          subtitle={`${tableName} · Còn ${remaining.length} mẫu`}
          action={
            <Button
              variant="outline"
              className="min-h-11 shrink-0"
              onClick={() => {
                setMode('list')
                window.scrollTo(0, 0)
              }}
            >
              <LayoutList data-icon="inline-start" />
              Xem tất cả
            </Button>
          }
        />
        <DiscoverDeck products={remaining} onDecided={(id) => setSeen((prev) => new Set(prev).add(id))} />
      </main>
    )
  }

  return (
    <main className="mx-auto min-h-svh w-full max-w-md pt-3 pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
      <div className="mb-6 px-4">
        <Header
          title={title}
          subtitle={`${tableName} · Tất cả ${products.length} mẫu`}
          action={
            <Button variant="outline" className="min-h-11 shrink-0" onClick={discover}>
              <Flower2 data-icon="inline-start" />
              {finished ? 'Lướt lại' : 'Khám phá'}
            </Button>
          }
        />
      </div>
      <FlowerGrid products={products} />
    </main>
  )
}

/** Flower shop home: swipe to discover, or browse everything as a photo grid. */
export function FlowerPage() {
  const qrToken = useTableStore((state) => state.qrToken)
  const table = useTable(qrToken)
  const menu = useMenu(table.data ? qrToken : null)

  if (!qrToken) {
    return <Message title="Vui lòng quét mã QR của cửa hàng" hint="Mở camera và quét mã QR để xem hoa và đặt hàng." />
  }
  if (table.isError) {
    return (
      <Message
        title="Mã QR không hợp lệ"
        hint="Vui lòng quét lại mã QR hoặc hỏi nhân viên."
        onRetry={() => void table.refetch()}
      />
    )
  }
  if (table.isPending || menu.isPending) {
    return (
      <main className="mx-auto flex h-svh w-full max-w-md flex-col px-4 py-4" aria-busy="true" aria-label="Đang tải hoa">
        <div className="min-h-0 flex-1 animate-pulse rounded-2xl bg-muted motion-reduce:animate-none" />
      </main>
    )
  }
  if (menu.isError) {
    return (
      <Message
        title="Không tải được danh sách hoa"
        hint="Vui lòng kiểm tra kết nối và thử lại."
        onRetry={() => void menu.refetch()}
      />
    )
  }

  const { products, shopName } = menu.data

  return (
    <>
      {products.length === 0 ? (
        <Message title="Chưa có mẫu hoa nào" />
      ) : (
        <Catalogue title={shopName || 'Tiệm hoa'} tableName={table.data.name} products={products} />
      )}
      {/* Outside the two modes, so the sheet keeps its state when the deck turns into the list. */}
      <CheckoutButton tableName={table.data.name} />
    </>
  )
}
