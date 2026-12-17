import { describe, it, expect, vi } from 'vitest'
import { createPriceStore, PRICES_KEY } from './createPriceStore'

function makeStorage(initial: Record<string, unknown> = {}) {
  const data = new Map(Object.entries(initial).map(([k, v]) => [k, JSON.stringify(v)]))
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    read: (k: string): unknown => JSON.parse(data.get(k) ?? 'null'),
  }
}

describe('createPriceStore', () => {
  it('ตั้งราคาแล้วแจ้งทุก component และจำไว้', () => {
    const storage = makeStorage()
    const store = createPriceStore(storage)
    const listener = vi.fn()
    store.subscribe(listener)
    store.set('Zelunium', '500')
    expect(listener).toHaveBeenCalledTimes(1)
    expect(store.get().Zelunium).toBe('500')
    expect(createPriceStore(storage).get().Zelunium).toBe('500')
  })

  it('อ่านใหม่เมื่อแท็บอื่นแก้ราคา', () => {
    const storage = makeStorage()
    const a = createPriceStore(storage)
    const b = createPriceStore(storage)
    a.set('Zelunium', '500')
    b.reload()
    b.set('Cor Core', '9')
    expect(storage.read(PRICES_KEY)).toEqual({ Zelunium: '500', 'Cor Core': '9' })
  })

  it('ข้อมูลเสียหรือไม่มี storage → เริ่มว่าง', () => {
    expect(createPriceStore(makeStorage({ [PRICES_KEY]: [1] })).get()).toEqual({})
    expect(createPriceStore(makeStorage({ [PRICES_KEY]: { A: 5, B: '7' } })).get()).toEqual({ B: '7' })
    expect(createPriceStore(null).get()).toEqual({})
  })
})

describe('ย้ายราคาจากก่อน v0.9.0', () => {
  const other = (id: number, name: string, price: number) => ({ id, category: 'other', name, price, qty: 2 })
  const material = (id: number, name: string) => ({ id, category: 'material', name, qty: 2 })

  it('รวมราคาจากทั้งสองแท็บ และข้ามช่องที่ว่าง', () => {
    const storage = makeStorage({
      'lro-grade-prices': { 'Etel Dust': '1000', Amber: '', 'Blacksmith Blessing': '90000' },
      'lro-reform-sdPrice': '2500',
    })
    expect(createPriceStore(storage).get()).toEqual({
      'Etel Dust': '1000', 'Blacksmith Blessing': '90000', Shadowdecon: '2500',
    })
  })

  it('วัตถุดิบด่วนใช้ราคากลาง รายการที่พิมพ์เองคงเดิม', () => {
    const stone = { id: 1, category: 'enhancement', type: 'Armor', grade: 'Low', qty: 1 }
    const storage = makeStorage({
      'lro-reform-items': [stone, other(2, 'Zelunium', 500), other(3, 'Cor Core', 0), other(4, 'ของฉัน', 77)],
    })
    expect(createPriceStore(storage).get()).toEqual({ Zelunium: '500' })
    expect(storage.read('lro-reform-items')).toEqual([
      stone, material(2, 'Zelunium'), material(3, 'Cor Core'), other(4, 'ของฉัน', 77),
    ])
  })

  it('แถวที่ราคาต่างจากราคากลางคงราคาเดิม ยอดของผู้ใช้จึงไม่เปลี่ยน', () => {
    const storage = makeStorage({
      'lro-reform-sdPrice': '2500',
      'lro-reform-items': [other(1, 'Shadowdecon', 3000), other(2, 'Shadowdecon', 2500)],
    })
    expect(createPriceStore(storage).get().Shadowdecon).toBe('2500')
    expect(storage.read('lro-reform-items')).toEqual([other(1, 'Shadowdecon', 3000), material(2, 'Shadowdecon')])
  })

  it('ย้ายครั้งเดียว — ราคาเก่าไม่กลับมาทับราคากลางที่แก้แล้ว', () => {
    const storage = makeStorage({ 'lro-reform-sdPrice': '2500' })
    createPriceStore(storage).set('Shadowdecon', '9999')
    expect(createPriceStore(storage).get().Shadowdecon).toBe('9999')
  })

  it('ข้อมูลเก่าเสีย → ไม่พัง', () => {
    const storage = makeStorage({ 'lro-grade-prices': null, 'lro-reform-sdPrice': 5, 'lro-reform-items': [null, {}] })
    expect(createPriceStore(storage).get()).toEqual({})
  })
})
