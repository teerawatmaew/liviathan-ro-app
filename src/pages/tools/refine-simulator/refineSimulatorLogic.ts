import type { RefineEquipType } from '@/types'
import { getBsbCost, getRefineSuccessRate } from '@/data/refine-rates'
import { getEventRefineItem, getEventOreLabel, getEffectiveEventRate, isEventRefineType } from '@/data/event-refine-items'

/**
 * แร่ที่ผู้ใช้เลือก
 * - enriched: อัตราสูงกว่าแร่ธรรมดา แต่ยังแตกได้ มีเฉพาะขั้นต่ำกว่า +10
 * - hd: อัตราเท่า Enriched และไม่แตก (ลด 1 ขั้น) ยกเว้นอาวุธ Lv.5 / เกราะ Lv.2 ที่แตกทุกแร่ตั้งแต่ +10
 */
export type OreType = 'normal' | 'enriched' | 'hd'

/** แปลงค่าที่เคยบันทึกไว้ — ก่อน v0.8.0 มีตัวเลือกรวม 'enrichedHd' ซึ่งทำงานเหมือน 'enriched' */
export function parseOreType(stored: unknown): OreType {
  return stored === 'normal' || stored === 'hd' ? stored : 'enriched'
}

/** อาวุธ Lv.5 / เกราะ Lv.2 (รวม Rate Up item ที่อิงอุปกรณ์กลุ่มนี้) */
export function isEtherEquip(equipType: string): boolean {
  const base = getEventRefineItem(equipType)?.baseEquipType ?? equipType
  return base === 'weapon_lv5' || base === 'armor_lv2'
}

/**
 * แร่ที่ใช้ได้จริงที่ขั้นนี้ — Enriched ใช้ได้ถึง +9, HD ใช้ได้ตั้งแต่ +7 (อาวุธ Lv.5 / เกราะ Lv.2 ตั้งแต่ +10)
 * ถ้าแร่ที่เลือกยังใช้หรือเลิกใช้ที่ขั้นนี้ ให้สลับไปอีกชนิดซึ่งอัตราสำเร็จเท่ากัน
 */
export function resolveOreType(equipType: string, fromLevel: number, oreType: OreType): OreType {
  if (oreType === 'normal') return 'normal'
  if (fromLevel >= 10) return 'hd'
  if (fromLevel < (isEtherEquip(equipType) ? 10 : 7)) return 'enriched'
  return oreType
}

/** Enriched กับ HD ใช้ตารางอัตราเดียวกัน */
export function getRateKey(oreType: OreType): 'normal' | 'enrichedHd' {
  return oreType === 'normal' ? 'normal' : 'enrichedHd'
}

export interface RollResult {
  newLevel: number
  broke: boolean
  success: boolean
  bsbUsed: number
  oreName: string
  successRate: number
  /** อัปเดต pity bonus หลัง roll นี้ (เฉพาะ event items ที่มี pityPerFail) */
  newPityStack?: number
}

export interface RollParams {
  /** RefineEquipType หรือ event item id (string) */
  equipType: string
  oreType: OreType
  /** ไม่มีผลกับอาวุธ Lv.5 / เกราะ Lv.2 */
  noBreak: boolean
  noLevelLoss: boolean
  useEventBsb?: boolean
  /** pity bonus ที่สะสมไว้ที่ level นี้ (เฉพาะ event items ที่มี pityPerFail) */
  pityStack?: number
}

export function getOreName(equipType: string, fromLevel: number, oreType: OreType): string {
  // Event items มี ore ของตัวเอง — Rate Up items ใช้แร่มาตรฐานของ baseEquipType
  const eventItem = getEventRefineItem(equipType)
  if (eventItem && !eventItem.baseEquipType) return getEventOreLabel(eventItem, fromLevel)

  const base = eventItem?.baseEquipType ?? equipType
  const isArmor = base === 'armor_lv1' || base === 'armor_lv2' || base === 'shadow_armor'
  const ore = resolveOreType(equipType, fromLevel, oreType)
  const prefix = ore === 'normal' ? '' : ore === 'hd' ? 'HD ' : 'Enriched '

  if (isEtherEquip(equipType)) {
    // แร่ HD ช่วง +10 ถึง +14 ยังเป็น HD Etherdeocon / HD Ethernium แล้วเปลี่ยนที่ +15
    const isHigh = fromLevel >= (ore === 'hd' ? 15 : 10)
    if (isArmor) return prefix + (isHigh ? 'Ether Carnium' : 'Ethernium')
    return prefix + (isHigh ? 'Ether Bradium' : 'Etherdeocon')
  }

  const isHigh = fromLevel >= 10
  if (isArmor) return prefix + (isHigh ? 'Carnium' : 'Elunium')
  // แร่ธรรมดาของอาวุธ Lv.1 / Lv.2 มีชื่อเฉพาะ — Enriched / HD ใช้ Oridecon เหมือนอาวุธอื่น
  if (ore === 'normal' && !isHigh && base === 'weapon_lv1') return 'Phracon'
  if (ore === 'normal' && !isHigh && base === 'weapon_lv2') return 'Emveretarcon'
  return prefix + (isHigh ? 'Bradium' : 'Oridecon')
}

export interface FailOutcome {
  broke: boolean
  /** จำนวนขั้นที่ลด (ไม่นับกรณีแตก) */
  drop: number
}

/**
 * BSB ที่เสียในการตีครั้งนี้ (0 = ไม่ได้เปิดใช้ หรือขั้นนี้ใช้ไม่ได้) — เสียทุกครั้งที่ตี ทั้งสำเร็จและล้มเหลว
 * ไม่รวม event item แบบ built-in ซึ่งไม่ใช้ BSB
 */
export function getBsbUsed(lvl: number, params: RollParams): number {
  return params.noLevelLoss ? (getBsbCost(lvl, params.useEventBsb) ?? 0) : 0
}

/**
 * ผลเมื่อตีล้มเหลว (ไม่รวม event item แบบ built-in ที่ไม่แตกและไม่ลดขั้น) — ตัวแรกที่เข้าเงื่อนไขชนะ:
 *   1. BSB (เฉพาะ +7 ถึง +14) — ขั้นคงเดิม
 *   2. อาวุธ Lv.5 / เกราะ Lv.2 — ต่ำกว่า +10 ลด 3 (ธรรมดา) หรือ 1 (Enriched) · ตั้งแต่ +10 แตกทุกแร่
 *   3. แร่ HD หรือเปิด noBreak — ลด 1 ขั้น ไม่แตก
 *   4. อื่น ๆ — แตก
 */
export function getFailOutcome(lvl: number, params: RollParams): FailOutcome {
  if (getBsbUsed(lvl, params) > 0) return { broke: false, drop: 0 }

  const ore = resolveOreType(params.equipType, lvl, params.oreType)
  if (isEtherEquip(params.equipType)) {
    if (lvl >= 10) return { broke: true, drop: 0 }
    return { broke: false, drop: ore === 'normal' ? 3 : 1 }
  }
  if (ore === 'hd' || params.noBreak) return { broke: false, drop: 1 }
  return { broke: true, drop: 0 }
}

/** จำลองการตีบวก 1 ครั้ง (ไม่มี side effect นอกจากสุ่ม) */
export function rollOne(lvl: number, params: RollParams): RollResult {
  const { equipType, oreType } = params
  const eventItem = isEventRefineType(equipType) ? getEventRefineItem(equipType)! : undefined
  const pityStack = params.pityStack ?? 0
  const rateKey = getRateKey(oreType)
  const successRate = eventItem
    ? getEffectiveEventRate(eventItem, lvl, pityStack, rateKey)
    : (getRefineSuccessRate(equipType as RefineEquipType, lvl, rateKey) ?? 100)
  const oreName = getOreName(equipType, lvl, oreType)
  // ไม่แตกและไม่ลดขั้นอยู่แล้ว (เช่น Ayothaya Helm, MP Shadow items) จึงไม่ใช้ BSB
  const isBuiltInSafe = !!eventItem?.noBreak && eventItem.noLevelLoss
  const bsbUsed = isBuiltInSafe ? 0 : getBsbUsed(lvl, params)

  if (Math.random() * 100 < successRate) {
    return {
      newLevel: lvl + 1, broke: false, success: true, bsbUsed, oreName, successRate,
      ...(eventItem && { newPityStack: 0 }),
    }
  }

  if (eventItem && isBuiltInSafe) {
    let newPityStack: number | undefined
    const perFail = eventItem.pityPerFail ?? 0
    if (perFail > 0 && eventItem.pityCaps) {
      const cap = eventItem.pityCaps[lvl] ?? null
      const baseRate = eventItem.rates[lvl] ?? 100
      newPityStack = cap !== null ? Math.min(pityStack + perFail, cap - baseRate) : pityStack + perFail
    }
    return { newLevel: lvl, broke: false, success: false, bsbUsed, oreName, successRate, newPityStack }
  }

  const { broke, drop } = getFailOutcome(lvl, params)
  return { newLevel: broke ? 0 : Math.max(0, lvl - drop), broke, success: false, bsbUsed, oreName, successRate }
}
