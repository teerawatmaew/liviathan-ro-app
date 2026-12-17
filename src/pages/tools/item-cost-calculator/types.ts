import type { PriceBook } from '@/features/prices/createPriceStore'
import { parsePrice } from '@/lib/zeny'

// ─── Shared utility ────────────────────────────────────────────────────────────

/** id ถัดไปของรายการ — คิดจาก id สูงสุดในรายการ เพื่อไม่ชนกับรายการที่โหลดจาก localStorage */
export function nextId(items: readonly { id: number }[]): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1
}

/** ส่วนที่ทุกรายการใน localStorage ต้องมี: id และจำนวนอย่างน้อย 1 */
function isStoredItem(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null) return false
  const { id, qty } = value as Record<string, unknown>
  return typeof id === 'number' && typeof qty === 'number' && qty >= 1
}

// ─── Reform & Craft ────────────────────────────────────────────────────────────

export type ItemType = 'Weapon' | 'Armor' | 'Accessory'
export type Grade = 'Low' | 'Medium' | 'High' | 'Supreme'

export interface EnhancementItem {
  id: number
  category: 'enhancement'
  type: ItemType
  grade: Grade
  qty: number
}

/** วัตถุดิบที่รู้จัก — ราคามาจากราคากลาง ไม่เก็บในรายการ */
export interface MaterialItem {
  id: number
  category: 'material'
  name: string
  qty: number
}

/** รายการที่ผู้ใช้พิมพ์ชื่อเอง — ราคาเป็นของแถวนั้น */
export interface OtherItem {
  id: number
  category: 'other'
  name: string
  price: number
  qty: number
}

export type CalcItem = EnhancementItem | MaterialItem | OtherItem

export const TYPES: ItemType[] = ['Weapon', 'Armor', 'Accessory']
export const GRADES: Grade[] = ['Low', 'Medium', 'High', 'Supreme']

/** ตรวจรายการที่โหลดจาก localStorage — รายการเสียหรืออ้าง grade ที่ไม่มีแล้วทำให้หน้าพัง */
export function isCalcItem(value: unknown): value is CalcItem {
  if (!isStoredItem(value)) return false
  if (value.category === 'enhancement') {
    return TYPES.includes(value.type as ItemType) && GRADES.includes(value.grade as Grade)
  }
  if (typeof value.name !== 'string') return false
  return value.category === 'material'
    || value.category === 'other' && typeof value.price === 'number' && value.price >= 0
}

export const CRAFT_ZENY: Record<Grade, number> = {
  Low: 20_000,
  Medium: 10_000,
  High: 20_000,
  Supreme: 50_000,
}

export const PREV_GRADE_NEEDED: Partial<Record<Grade, number>> = {
  Medium: 3,
  High: 3,
  Supreme: 3,
}

export const PRESET_ITEMS: { name: string; emoji: string; group: string }[] = [
  { name: 'Shadowdecon',                      emoji: '💠', group: 'ทั่วไป' },
  { name: 'Reform Stone',                     emoji: '🪨', group: 'ทั่วไป' },
  { name: 'Zelunium',                         emoji: '💎', group: 'ทั่วไป' },
  { name: 'Blacksmith Blessing',              emoji: '⚔️', group: 'ทั่วไป' },
  { name: 'Gray Shard',                       emoji: '🩶', group: 'Thanos' },
  { name: 'Temporal Spell',                   emoji: '✨', group: 'Temporal' },
  { name: 'Temporal Gemstone',                emoji: '🔮', group: 'Temporal' },
  { name: 'Somatology Research Document',     emoji: '📄', group: 'Patent / OS' },
  { name: 'Somatology Experimental Fragment', emoji: '🧪', group: 'Patent / OS' },
  { name: 'Unknown Part',                     emoji: '⚙️', group: 'Patent / OS' },
  { name: 'Cor Core',                         emoji: '🔩', group: 'Patent / OS' },
]

export interface Breakdown {
  crafts: Partial<Record<Grade, number>>
  shadowdecon: number
  zenyCraft: number
}

export function calcBreakdown(grade: Grade, qty: number): Breakdown {
  const chain: Grade[] = ['Supreme', 'High', 'Medium', 'Low']
  const startIdx = chain.indexOf(grade)

  const crafts: Partial<Record<Grade, number>> = {}
  let q = qty
  for (let i = startIdx; i < chain.length; i++) {
    crafts[chain[i]] = q
    if (i < chain.length - 1) q *= 3
  }

  const shadowdecon = crafts.Low ?? 0
  const zenyCraft = (Object.entries(crafts) as [Grade, number][]).reduce(
    (sum, [g, n]) => sum + n * CRAFT_ZENY[g],
    0,
  )

  return { crafts, shadowdecon, zenyCraft }
}

export function calcReformTotal(breakdown: Breakdown, shadowdeconPrice: number): number {
  return breakdown.zenyCraft + breakdown.shadowdecon * shadowdeconPrice
}

/** ต้นทุนของ 1 รายการ (วัตถุดิบที่ยังไม่มีราคานับเป็น 0) */
export function calcItemCost(item: CalcItem, prices: PriceBook): number {
  if (item.category === 'other') return item.price * item.qty
  if (item.category === 'material') return parsePrice(prices[item.name]) * item.qty
  return calcReformTotal(calcBreakdown(item.grade, item.qty), parsePrice(prices.Shadowdecon))
}

/** วัตถุดิบที่ยังไม่ได้ใส่ราคา (ชื่อ → จำนวน) — ไม่ถูกรวมในยอด ต้องเตือนผู้ใช้ */
export function getUnpricedReformMaterials(items: readonly CalcItem[], prices: PriceBook): Map<string, number> {
  const unpriced = new Map<string, number>()
  const add = (name: string, qty: number) => unpriced.set(name, (unpriced.get(name) ?? 0) + qty)
  for (const item of items) {
    if (item.category === 'other') {
      if (item.price === 0) add(item.name.trim() || '(ไม่มีชื่อ)', item.qty)
    } else if (item.category === 'material') {
      if (parsePrice(prices[item.name]) === 0) add(item.name, item.qty)
    } else if (parsePrice(prices.Shadowdecon) === 0) {
      add('Shadowdecon', calcBreakdown(item.grade, item.qty).shadowdecon)
    }
  }
  return unpriced
}

// ─── Grade Item ────────────────────────────────────────────────────────────────

export type GradeRecipeName =
  | 'Etel Stone'
  | 'Blessed Etel Dust'
  | 'Etel Aquamarine'
  | 'Etel Topaz'
  | 'Etel Amethyst'
  | 'Etel Amber'

export type GradeMaterial =
  | 'Etel Dust'
  | 'Etel Stone'
  | 'Blacksmith Blessing'
  | 'Aquamarine'
  | 'Topaz'
  | 'Amethyst'
  | 'Amber'

export interface GradeRecipe {
  npcZeny: number
  materials: { item: GradeMaterial; qty: number }[]
}

export const GRADE_RECIPES: Record<GradeRecipeName, GradeRecipe> = {
  'Etel Stone':        { npcZeny: 100_000, materials: [{ item: 'Etel Dust', qty: 5 }] },
  'Blessed Etel Dust': { npcZeny: 100_000, materials: [{ item: 'Etel Dust', qty: 5 }, { item: 'Blacksmith Blessing', qty: 1 }] },
  'Etel Aquamarine':   { npcZeny: 100_000, materials: [{ item: 'Etel Stone', qty: 3 }, { item: 'Aquamarine', qty: 1 }] },
  'Etel Topaz':        { npcZeny: 200_000, materials: [{ item: 'Etel Stone', qty: 6 }, { item: 'Topaz', qty: 1 }] },
  'Etel Amethyst':     { npcZeny: 300_000, materials: [{ item: 'Etel Stone', qty: 10 }, { item: 'Amethyst', qty: 1 }] },
  'Etel Amber':        { npcZeny: 500_000, materials: [{ item: 'Etel Stone', qty: 15 }, { item: 'Amber', qty: 1 }] },
}

export const GRADE_RECIPE_NAMES = Object.keys(GRADE_RECIPES) as GradeRecipeName[]

export const GRADE_MATERIAL_INPUTS: { key: GradeMaterial; label: string; emoji: string }[] = [
  { key: 'Etel Dust',           label: 'Etel Dust',           emoji: '🌫️' },
  { key: 'Etel Stone',          label: 'Etel Stone',          emoji: '🟦' },
  { key: 'Blacksmith Blessing', label: 'Blacksmith Blessing',  emoji: '⚔️' },
  { key: 'Aquamarine',          label: 'Aquamarine',          emoji: '🔵' },
  { key: 'Topaz',               label: 'Topaz',               emoji: '🟡' },
  { key: 'Amethyst',            label: 'Amethyst',            emoji: '🟣' },
  { key: 'Amber',               label: 'Amber',               emoji: '🟠' },
]

export interface GradeCalcItem {
  id: number
  recipe: GradeRecipeName
  qty: number
}

/** ตรวจรายการที่โหลดจาก localStorage — สูตรอาจถูกถอดออกไปแล้ว */
export function isGradeCalcItem(value: unknown): value is GradeCalcItem {
  return isStoredItem(value) && GRADE_RECIPE_NAMES.includes(value.recipe as GradeRecipeName)
}

export function calcGradeItemCost(
  recipe: GradeRecipeName,
  qty: number,
  prices: PriceBook,
  calcEtelFromDust: boolean,
): { total: number; npcZeny: number; materialLines: { label: string; qty: number; unitPrice: number; subtotal: number }[] } {
  const r = GRADE_RECIPES[recipe]
  const effectivePrice = (mat: GradeMaterial): number => {
    if (mat === 'Etel Stone' && calcEtelFromDust) {
      const dustPrice = parsePrice(prices['Etel Dust'])
      return GRADE_RECIPES['Etel Stone'].npcZeny + 5 * dustPrice
    }
    return parsePrice(prices[mat])
  }
  const npcZeny = r.npcZeny * qty
  const materialLines = r.materials.map(m => {
    const totalQty = m.qty * qty
    const unitPrice = effectivePrice(m.item)
    return {
      label: m.item === 'Etel Stone' && calcEtelFromDust ? `${m.item} (คำนวณ)` : m.item,
      qty: totalQty,
      unitPrice,
      subtotal: totalQty * unitPrice,
    }
  })
  const total = npcZeny + materialLines.reduce((s, l) => s + l.subtotal, 0)
  return { total, npcZeny, materialLines }
}
