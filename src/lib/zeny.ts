export function formatZeny(n: number): string {
  return n.toLocaleString('en-US') + 'z'
}

/** ราคาที่ผู้ใช้กรอก → จำนวนเต็ม ≥ 0 (ว่าง / ติดลบ / อ่านไม่ได้ = 0 คือยังไม่ใส่ราคา) */
export function parsePrice(raw: string | undefined): number {
  const n = Math.floor(Number(raw))
  return Number.isFinite(n) && n > 0 ? n : 0
}

/** อัตราตลาด (บาทต่อ 1M Zeny) ที่ผู้ใช้กรอก — ว่างหรือ ≤ 0 = null คือคำนวณไม่ได้ */
export function parseRate(raw: string): number | null {
  const r = parseFloat(raw)
  return isNaN(r) || r <= 0 ? null : r
}

export function zenyToBaht(zeny: number, rate: number): number {
  return (zeny / 1_000_000) * rate
}
