import { parseStored } from '@/lib/parse-stored'
import { parsePrice } from '@/lib/zeny'

/**
 * วัตถุดิบด่วนของ Item Cost ณ v0.8.1 ซึ่งเก็บราคาไว้ในแต่ละแถว
 * เป็นรายชื่อของข้อมูลเก่า — ห้ามแก้ตาม PRESET_ITEMS
 */
const LEGACY_PRESETS: readonly unknown[] = [
  'Shadowdecon', 'Reform Stone', 'Zelunium', 'Blacksmith Blessing', 'Gray Shard', 'Temporal Spell',
  'Temporal Gemstone', 'Somatology Research Document', 'Somatology Experimental Fragment', 'Unknown Part', 'Cor Core',
]

interface LegacyPresetRow {
  id: number
  name: string
  price: number
  qty: number
}

function isLegacyPresetRow(row: unknown): row is LegacyPresetRow {
  if (typeof row !== 'object' || row === null) return false
  const { category, name, price } = row as Record<string, unknown>
  return category === 'other' && LEGACY_PRESETS.includes(name) && typeof price === 'number'
}

/**
 * ย้ายราคาที่เคยเก็บแยกตามหน้า (ก่อน v0.9.0) มาเป็นราคากลาง — ทำครั้งเดียวตอนยังไม่มี `pricesKey`
 * แถววัตถุดิบด่วนเปลี่ยนเป็น category 'material' ที่อ่านราคากลาง
 * ยกเว้นแถวที่ราคาต่างจากราคากลาง คงเป็น 'other' ราคาเดิม
 * ยอดของรายการที่ใส่ราคาครบแล้วจึงไม่เปลี่ยน ส่วนช่องที่เคยว่างจะได้ราคากลาง ยอดจึงเพิ่มขึ้นได้
 */
export function migrateLegacyPrices(
  storage: Pick<Storage, 'getItem' | 'setItem'>,
  pricesKey: string,
): Record<string, string> {
  const prices: Record<string, string> = {}

  const gradePrices: Record<string, unknown> = parseStored(storage.getItem('lro-grade-prices'), {})
  for (const [name, raw] of Object.entries(gradePrices)) {
    if (typeof raw === 'string' && raw !== '') prices[name] = raw
  }
  const shadowdecon = parseStored(storage.getItem('lro-reform-sdPrice'), '')
  if (shadowdecon !== '') prices.Shadowdecon = shadowdecon

  const rows = parseStored<unknown[]>(storage.getItem('lro-reform-items'), [])
  const migratedRows = rows.map((row) => {
    if (!isLegacyPresetRow(row)) return row
    const shared = parsePrice(prices[row.name])
    if (row.price > 0 && shared === 0) prices[row.name] = String(row.price)
    else if (row.price > 0 && row.price !== shared) return row
    return { id: row.id, category: 'material', name: row.name, qty: row.qty }
  })

  try {
    // ราคาก่อน: ถ้าเขียนได้แค่อย่างเดียว แถวเดิมยังมีราคาของตัวเองอยู่
    storage.setItem(pricesKey, JSON.stringify(prices))
    if (rows.length > 0) storage.setItem('lro-reform-items', JSON.stringify(migratedRows))
  } catch {
    // quota exceeded — ใช้ราคาที่อ่านได้ในรอบนี้ แล้วลองใหม่ครั้งหน้า
  }
  return prices
}
