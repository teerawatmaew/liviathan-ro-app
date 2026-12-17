import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { priceStore } from './priceStore'
import { usePrices } from './usePrices'

/** ช่องกรอกราคากลางของไอเทม — ช่องชื่อเดียวกันทุกที่แสดงและแก้ค่าเดียวกัน */
export function PriceInput({ name, className }: { name: string; className?: string }) {
  const prices = usePrices()
  return (
    <div className={cn('relative', className)}>
      <Input
        type="number"
        inputMode="numeric"
        min="0"
        placeholder="0"
        value={prices[name] ?? ''}
        aria-label={`ราคา ${name}`}
        onChange={(e) => priceStore.set(name, e.target.value)}
        className="pr-6"
      />
      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground pointer-events-none">z</span>
    </div>
  )
}
