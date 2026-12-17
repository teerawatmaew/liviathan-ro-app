import { describe, it, expect } from 'vitest'
import { BSB_NAME, calcRefineCost, getPlannedMaterials } from './refineCost'

describe('getPlannedMaterials', () => {
  const plan = { equipType: 'weapon_lv4', oreType: 'hd', startLevel: 0, targetLevel: 11, usesBsb: true } as const

  it('รวมแร่ทุกชนิดในช่วงที่ตี ไม่ซ้ำ และ BSB', () => {
    expect(getPlannedMaterials(plan)).toEqual(['Enriched Oridecon', 'HD Oridecon', 'HD Bradium', BSB_NAME])
  })

  it('ไม่มี BSB เมื่อปิดไว้ หรือช่วงที่ตีใช้ BSB ไม่ได้ (ต่ำกว่า +7)', () => {
    expect(getPlannedMaterials({ ...plan, usesBsb: false })).not.toContain(BSB_NAME)
    expect(getPlannedMaterials({ ...plan, targetLevel: 7 })).not.toContain(BSB_NAME)
    expect(getPlannedMaterials({ ...plan, startLevel: 15, targetLevel: 20 })).not.toContain(BSB_NAME)
  })

  it('event item ใช้แร่ของตัวเอง', () => {
    expect(getPlannedMaterials({ ...plan, equipType: 'event_ayothaya_helm', usesBsb: false }))
      .toEqual(['[Event] เหล็กไหลอโยธยา'])
  })
})

describe('calcRefineCost', () => {
  const prices = { 'HD Oridecon': '50000', [BSB_NAME]: '100000' }

  it('รวมแร่ BSB และค่าตี', () => {
    const { total, unpriced } = calcRefineCost(
      { oreBreakdown: { 'HD Oridecon': 3 }, totalBsb: 2, totalZeny: 40_000 }, [], prices,
    )
    expect(total).toBe(3 * 50_000 + 2 * 100_000 + 40_000)
    expect(unpriced.size).toBe(0)
  })

  it('ของที่ใช้แล้วแต่ไม่มีราคาต้องแจ้ง ของที่ยังไม่ได้ใช้ไม่ต้อง', () => {
    const { total, unpriced } = calcRefineCost(
      { oreBreakdown: { Oridecon: 4 }, totalBsb: 0, totalZeny: 0 }, ['Oridecon', 'Bradium'], prices,
    )
    expect(total).toBe(0)
    expect([...unpriced]).toEqual([['Oridecon', 4]])
  })

  it('แสดงวัตถุดิบตามแผนก่อน แล้วตามด้วยที่ใช้ไปนอกแผน', () => {
    const { lines } = calcRefineCost(
      { oreBreakdown: { Oridecon: 1 }, totalBsb: 0, totalZeny: 0 }, ['HD Oridecon'], prices,
    )
    expect(lines).toEqual([
      { name: 'HD Oridecon', qty: 0, subtotal: 0 },
      { name: 'Oridecon', qty: 1, subtotal: 0 },
    ])
  })
})
