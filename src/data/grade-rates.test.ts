import { describe, expect, it } from 'vitest'
import { GRADE_STEPS } from './grade-rates'

describe('GRADE_STEPS', () => {
  it('ช่วงขั้นตีบวกต่อเนื่องกันถึง +20 ไม่ทับและไม่มีช่องว่าง', () => {
    for (const step of GRADE_STEPS) {
      step.rates.forEach((r, i) => {
        if (i > 0) expect(r.refineMin).toBe(step.rates[i - 1].refineMax + 1)
      })
      expect(step.rates.at(-1)!.refineMax).toBe(20)
    }
  })

  it('ช่วงกิจกรรมเพิ่มอัตราสำเร็จ 10% ทุกช่อง (ประกาศ 2 ธ.ค. 2569)', () => {
    for (const r of GRADE_STEPS.flatMap((s) => s.rates)) expect(r.event).toBe(r.normal + 10)
  })

  it('แบบปลอดภัยใช้วัตถุดิบและ Zeny 5 เท่าของแบบเสี่ยง', () => {
    for (const s of GRADE_STEPS) {
      expect(s.safe.qty).toBe(s.risky.qty * 5)
      expect(s.safe.zeny).toBe(s.risky.zeny * 5)
    }
  })
})
