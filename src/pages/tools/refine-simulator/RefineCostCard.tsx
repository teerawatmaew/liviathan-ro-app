import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PriceInput } from '@/features/prices/PriceInput'
import { UnpricedNotice } from '@/features/prices/UnpricedNotice'
import { usePrices } from '@/features/prices/usePrices'
import { useLocalStorage } from '@/hooks/use-local-storage'
import { formatZeny, parseRate, zenyToBaht } from '@/lib/zeny'
import { PATHS } from '@/routes/paths'
import { calcRefineCost } from './refineCost'
import type { RefineUsage } from './refineCost'

interface Props {
  planned: string[]
  usage: RefineUsage
  /** อุปกรณ์มาตรฐานยังไม่มีข้อมูลค่าตีของ NPC */
  knowsNpcFee: boolean
  breakCount: number
}

export default function RefineCostCard({ planned, usage, knowsNpcFee, breakCount }: Props) {
  const prices = usePrices()
  const [rateInput] = useLocalStorage('lro-zeny-rate', '')
  const rate = parseRate(rateInput)
  const { lines, total, unpriced } = calcRefineCost(usage, planned, prices)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">ต้นทุนที่ใช้ไป</CardTitle>
        <CardDescription>กรอกราคาต่อชิ้น — ราคาใช้ร่วมกันทุกเครื่องมือ และถูกจำไว้ในเครื่องนี้</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="divide-y text-sm">
          {lines.map((line) => (
            <li key={line.name} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 py-2">
              <span className="w-full sm:w-auto sm:flex-1">{line.name}</span>
              <PriceInput name={line.name} className="w-36" />
              <span className="w-16 text-right tabular-nums text-muted-foreground">× {line.qty.toLocaleString()}</span>
              <span className="ml-auto sm:ml-0 sm:w-36 text-right tabular-nums font-medium">{formatZeny(line.subtotal)}</span>
            </li>
          ))}
          {knowsNpcFee && (
            <li className="flex items-center justify-between py-2">
              <span>ค่าตี (NPC)</span>
              <span className="tabular-nums font-medium">{formatZeny(usage.totalZeny)}</span>
            </li>
          )}
        </ul>

        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t pt-3">
          <span className="font-semibold">รวม</span>
          <div className="text-right">
            <div className="text-xl font-bold tabular-nums text-primary">{formatZeny(total)}</div>
            <div className="text-xs text-muted-foreground tabular-nums">
              {rate !== null ? (
                `≈ ${zenyToBaht(total, rate).toLocaleString('en-US', { maximumFractionDigits: 2 })} บาท (1M = ${rate} บาท)`
              ) : (
                <Link to={PATHS.TOOLS_ZENY_CALCULATOR} className="underline underline-offset-2 hover:text-foreground">
                  กรอกอัตราแลกเปลี่ยนเพื่อดูเป็นบาท
                </Link>
              )}
            </div>
          </div>
        </div>

        <UnpricedNotice materials={unpriced} />
        {(!knowsNpcFee || breakCount > 0) && (
          <p className="text-xs text-muted-foreground">
            ยังไม่รวม{' '}
            {[
              !knowsNpcFee && 'ค่าตีของ NPC (ยังไม่มีข้อมูล)',
              breakCount > 0 && `ราคาอุปกรณ์ที่แตก ${breakCount.toLocaleString()} ชิ้น`,
            ].filter(Boolean).join(' และ')}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
