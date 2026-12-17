function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function hasSameKind(value: unknown, sample: unknown): boolean {
  if (Array.isArray(sample)) return Array.isArray(value)
  if (isPlainObject(sample)) return isPlainObject(value)
  return typeof value === typeof sample
}

/**
 * แปลงข้อความจาก localStorage เป็นค่าชนิดเดียวกับ `initial`
 * - อ่านไม่ได้ / คนละชนิด → `initial` (ไม่ให้ข้อมูลที่เสียทำให้หน้าพัง)
 * - object: field ที่ขาดหรือผิดชนิดใช้ค่าจาก `initial` เฉพาะ field นั้น
 * - ไม่ตรวจสมาชิกใน array — ส่ง `sanitize` ให้ `useLocalStorage` แทน
 */
export function parseStored<T>(raw: string | null, initial: T): T {
  if (raw === null) return initial
  let value: unknown
  try {
    value = JSON.parse(raw)
  } catch {
    return initial
  }
  if (!hasSameKind(value, initial)) return initial
  if (!isPlainObject(value) || !isPlainObject(initial)) return value as T

  const merged: Record<string, unknown> = { ...value }
  for (const [key, sample] of Object.entries(initial)) {
    if (!hasSameKind(value[key], sample)) merged[key] = sample
  }
  return merged as T
}
