import { describe, it, expect } from 'vitest'
import { formatZeny, parsePrice, parseRate, zenyToBaht } from './zeny'

describe('formatZeny', () => {
  it('formats with commas and z suffix', () => {
    expect(formatZeny(1_000_000)).toBe('1,000,000z')
    expect(formatZeny(999)).toBe('999z')
    expect(formatZeny(0)).toBe('0z')
  })
})

describe('parsePrice', () => {
  it('อ่านจำนวนเต็ม ปัดเศษทิ้ง และรองรับ 1e6', () => {
    expect(parsePrice('50000')).toBe(50_000)
    expect(parsePrice('12.9')).toBe(12)
    expect(parsePrice('1e6')).toBe(1_000_000)
  })

  it('ว่าง / ติดลบ / อ่านไม่ได้ → 0', () => {
    for (const raw of ['', '-50000', 'abc', undefined]) expect(parsePrice(raw)).toBe(0)
  })
})

describe('อัตราบาท', () => {
  it('ว่างหรือ ≤ 0 → คำนวณไม่ได้', () => {
    for (const raw of ['', '0', '-7', 'abc']) expect(parseRate(raw)).toBeNull()
    expect(parseRate('7.5')).toBe(7.5)
  })

  it('บาทต่อ 1M Zeny', () => {
    expect(zenyToBaht(56_000_000, 7)).toBe(392)
  })
})
