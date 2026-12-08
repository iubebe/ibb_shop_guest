import { Flower2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FlowerImageProps {
  src: string | null
  alt: string
  loading?: 'lazy' | 'eager'
  className?: string
}

/** Product photo filling its parent box; a flower placeholder when the product has none. */
export function FlowerImage({ src, alt, loading = 'lazy', className }: FlowerImageProps) {
  if (!src) {
    return (
      <div role="img" aria-label={alt} className={cn('flex size-full items-center justify-center bg-muted', className)}>
        <Flower2 className="size-16 text-muted-foreground" aria-hidden />
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      draggable={false}
      className={cn('size-full bg-muted object-cover', className)}
    />
  )
}
