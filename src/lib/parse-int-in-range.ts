/**
 * แปลงข้อความที่กำลังพิมพ์เป็นจำนวนเต็มในช่วง [min, max]
 * - ว่าง / ไม่ใช่ตัวเลข / ต่ำกว่า min → null (ยังพิมพ์ไม่เสร็จ — ให้คงค่าเดิมไว้)
 * - เกิน max → max
 */
export function parseIntInRange(raw: string, min: number, max = Infinity): number | null {
  const n = parseInt(raw, 10)
  if (isNaN(n) || n < min) return null
  return Math.min(n, max)
}
