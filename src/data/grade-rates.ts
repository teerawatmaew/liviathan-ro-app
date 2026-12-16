/**
 * อัตราสำเร็จการเสริม Grade (อาวุธ Lv.5 / เกราะ Lv.2)
 *
 * แหล่งข้อมูล (roGGT):
 * - อัตราปกติ/กิจกรรม: https://ro.gnjoy.in.th/grade-refine-rate-up-event-2-december-2026/ (2–23 ธ.ค. 2569)
 * - วัตถุดิบ, Zeny, บทลงโทษ: https://ro.gnjoy.in.th/item-gradereform/ (ปรับปรุง 14 ม.ค. 2569)
 */

export interface GradeRate {
  /** ช่วงขั้นตีบวกของอุปกรณ์ (รวมปลายทั้งสองด้าน) */
  refineMin: number
  refineMax: number
  /** อัตราสำเร็จปกติ (%) */
  normal: number
  /** อัตราสำเร็จช่วง Rate Up (%) */
  event: number
}

export interface GradeAttemptCost {
  qty: number
  zeny: number
}

export interface GradeStep {
  from: string
  to: string
  material: string
  /** ล้มเหลว = ไอเทมแตกสลาย */
  risky: GradeAttemptCost
  /** ล้มเหลว = ไอเทมปลอดภัย */
  safe: GradeAttemptCost
  /** จำนวน Blessed Etel Dust ต่ออัตราสำเร็จ +1% */
  blessedDustPerPercent: number
  rates: GradeRate[]
}

export const GRADE_STEPS: GradeStep[] = [
  {
    from: 'No Grade', to: 'D', material: 'Etel Aquamarine',
    risky: { qty: 1, zeny: 100_000 }, safe: { qty: 5, zeny: 500_000 },
    blessedDustPerPercent: 1,
    rates: [
      { refineMin: 9,  refineMax: 9,  normal: 10, event: 20 },
      { refineMin: 10, refineMax: 10, normal: 20, event: 30 },
      { refineMin: 11, refineMax: 15, normal: 70, event: 80 },
      { refineMin: 16, refineMax: 20, normal: 80, event: 90 },
    ],
  },
  {
    from: 'D', to: 'C', material: 'Etel Topaz',
    risky: { qty: 1, zeny: 125_000 }, safe: { qty: 5, zeny: 625_000 },
    blessedDustPerPercent: 3,
    rates: [
      { refineMin: 10, refineMax: 10, normal: 20, event: 30 },
      { refineMin: 11, refineMax: 15, normal: 60, event: 70 },
      { refineMin: 16, refineMax: 20, normal: 70, event: 80 },
    ],
  },
  {
    from: 'C', to: 'B', material: 'Etel Amethyst',
    risky: { qty: 1, zeny: 200_000 }, safe: { qty: 5, zeny: 1_000_000 },
    blessedDustPerPercent: 5,
    rates: [
      { refineMin: 11, refineMax: 15, normal: 50, event: 60 },
      { refineMin: 16, refineMax: 20, normal: 60, event: 70 },
    ],
  },
  {
    from: 'B', to: 'A', material: 'Etel Amber',
    risky: { qty: 2, zeny: 500_000 }, safe: { qty: 10, zeny: 2_500_000 },
    blessedDustPerPercent: 7,
    rates: [
      { refineMin: 11, refineMax: 15, normal: 40, event: 50 },
      { refineMin: 16, refineMax: 20, normal: 50, event: 60 },
    ],
  },
]
