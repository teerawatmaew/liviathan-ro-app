import { getBsbCost } from '@/data/refine-rates'
import type { PriceBook } from '@/features/prices/createPriceStore'
import { parsePrice } from '@/lib/zeny'
import { getOreName } from './refineSimulatorLogic'
import type { OreType } from './refineSimulatorLogic'

export const BSB_NAME = 'Blacksmith Blessing'

interface Plan {
  equipType: string
  oreType: OreType
  startLevel: number
  targetLevel: number
  usesBsb: boolean
}

/** วัตถุดิบที่จะใช้จากขั้นเริ่มต้นถึงเป้าหมาย — ให้กรอกราคาได้ก่อนเริ่มตี */
export function getPlannedMaterials({ equipType, oreType, startLevel, targetLevel, usesBsb }: Plan): string[] {
  const names = new Set<string>()
  let needsBsb = false
  for (let lvl = startLevel; lvl < targetLevel; lvl++) {
    names.add(getOreName(equipType, lvl, oreType))
    if (usesBsb && getBsbCost(lvl) !== null) needsBsb = true
  }
  if (needsBsb) names.add(BSB_NAME)
  return [...names]
}

export interface RefineUsage {
  oreBreakdown: Readonly<Record<string, number>>
  totalBsb: number
  /** ค่าตีที่จ่าย NPC — 0 เมื่อไม่มีข้อมูล */
  totalZeny: number
}

export interface RefineCostLine {
  name: string
  qty: number
  subtotal: number
}

/** ต้นทุนของที่ใช้ไปแล้ว — planned ที่ยังไม่ถูกใช้แสดงเป็นจำนวน 0 */
export function calcRefineCost(usage: RefineUsage, planned: readonly string[], prices: PriceBook) {
  const used = new Map(Object.entries(usage.oreBreakdown))
  if (usage.totalBsb > 0) used.set(BSB_NAME, usage.totalBsb)

  const lines: RefineCostLine[] = []
  const unpriced = new Map<string, number>()
  for (const name of new Set([...planned, ...used.keys()])) {
    const qty = used.get(name) ?? 0
    const price = parsePrice(prices[name])
    if (qty > 0 && price === 0) unpriced.set(name, qty)
    lines.push({ name, qty, subtotal: qty * price })
  }
  const total = usage.totalZeny + lines.reduce((sum, line) => sum + line.subtotal, 0)
  return { lines, total, unpriced }
}
