import { describe, it, expect } from 'vitest'
import { parseStored } from './parse-stored'

describe('parseStored', () => {
  it('ไม่มีค่า / JSON เสีย → ค่าเริ่มต้น', () => {
    expect(parseStored(null, 5)).toBe(5)
    expect(parseStored('{oops', 5)).toBe(5)
  })

  it('ชนิดตรงกัน → ใช้ค่าที่เก็บไว้', () => {
    expect(parseStored('7', 5)).toBe(7)
    expect(parseStored('false', true)).toBe(false)
    expect(parseStored('"hd"', 'normal')).toBe('hd')
    expect(parseStored('[]', [{ id: 1 }])).toEqual([])
  })

  it('คนละชนิด → ค่าเริ่มต้น', () => {
    const list = [{ id: 1 }]
    expect(parseStored('{}', list)).toBe(list)
    expect(parseStored('null', list)).toBe(list)
    expect(parseStored('"7"', 5)).toBe(5)
    expect(parseStored('[]', { str: 1 })).toEqual({ str: 1 })
    expect(parseStored('null', { str: 1 })).toEqual({ str: 1 })
  })

  it('object ที่ขาดหรือมี field ผิดชนิด → เติมเฉพาะ field นั้น', () => {
    expect(parseStored('{"str":90,"agi":"x"}', { str: 1, agi: 1, vit: 1 })).toEqual({ str: 90, agi: 1, vit: 1 })
  })
})
