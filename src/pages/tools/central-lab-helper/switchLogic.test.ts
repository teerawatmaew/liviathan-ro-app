import { describe, it, expect } from 'vitest'
import { decimalToBits, parseSwitchInput } from './switchLogic'

describe('decimalToBits', () => {
  it('เรียง SW1 → SW8 (MSB ก่อน)', () => {
    expect(decimalToBits(1).map((b) => b.label)).toEqual(['SW1', 'SW2', 'SW3', 'SW4', 'SW5', 'SW6', 'SW7', 'SW8'])
  })

  it('170 = 10101010', () => {
    expect(decimalToBits(170).map((b) => b.value).join('')).toBe('10101010')
  })

  it('ตรงกับตัวอย่างใน iRO Wiki: 70 = Switch 2 (64) + 6 (4) + 7 (2)', () => {
    expect(decimalToBits(70).filter((b) => b.value === 1).map((b) => b.label)).toEqual(['SW2', 'SW6', 'SW7'])
  })

  it('1 เปิดเฉพาะ SW8, 255 เปิดทุกตัว', () => {
    expect(decimalToBits(1).filter((b) => b.value === 1).map((b) => b.label)).toEqual(['SW8'])
    expect(decimalToBits(255).every((b) => b.value === 1)).toBe(true)
  })
})

describe('parseSwitchInput', () => {
  it('ค่าว่าง', () => {
    expect(parseSwitchInput('  ')).toEqual({ kind: 'empty' })
  })

  it('ค่าในช่วง 1–255', () => {
    expect(parseSwitchInput('170')).toEqual({ kind: 'ok', value: 170 })
  })

  it('นอกช่วงหรือไม่ใช่จำนวนเต็ม = invalid (ไม่ clamp เงียบ)', () => {
    expect(parseSwitchInput('0').kind).toBe('invalid')
    expect(parseSwitchInput('256').kind).toBe('invalid')
    expect(parseSwitchInput('12.5').kind).toBe('invalid')
  })
})
