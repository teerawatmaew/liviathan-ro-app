import { describe, expect, it } from 'vitest'
import { parseIntInRange } from './parse-int-in-range'

describe('parseIntInRange', () => {
  it('ค่าที่อยู่ในช่วงใช้ได้ตามที่พิมพ์', () => {
    expect(parseIntInRange('85', 1, 99)).toBe(85)
    expect(parseIntInRange('12', 1)).toBe(12)
  })

  it('ช่องว่างหรือต่ำกว่า min ยังไม่ถือว่าเป็นค่าใหม่', () => {
    expect(parseIntInRange('', 1, 99)).toBeNull()
    expect(parseIntInRange('abc', 1, 99)).toBeNull()
    expect(parseIntInRange('0', 1, 99)).toBeNull()
    expect(parseIntInRange('-5', 1, 99)).toBeNull()
  })

  it('เกิน max ใช้ค่า max', () => {
    expect(parseIntInRange('185', 1, 99)).toBe(99)
  })
})
