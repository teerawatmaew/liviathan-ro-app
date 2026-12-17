import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createTimerStore } from './createTimerStore'

function makeStorage() {
  const data = new Map<string, string>()
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  }
}

describe('createTimerStore', () => {
  beforeEach(() => void vi.useFakeTimers())
  afterEach(() => void vi.useRealTimers())

  it('นับต่อและเตือนหนึ่งครั้งแม้ไม่มี component ฟังอยู่', () => {
    const onExpire = vi.fn()
    const store = createTimerStore({ onExpire, storage: null })
    store.start('p1', 10)
    vi.advanceTimersByTime(4000)
    expect(store.get('p1')?.remaining).toBe(6)
    vi.advanceTimersByTime(60_000)
    expect(store.get('p1')).toEqual({ remaining: 0, endAt: null })
    expect(onExpire).toHaveBeenCalledTimes(1)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('หยุดแล้วเวลาไม่เดิน เริ่มต่อได้ และแต่ละตัวแยกกัน', () => {
    const store = createTimerStore({ onExpire: vi.fn(), storage: null })
    store.start('p1', 10)
    store.start('p2', 20)
    vi.advanceTimersByTime(3000)
    store.pause('p1')
    vi.advanceTimersByTime(5000)
    expect(store.get('p1')).toEqual({ remaining: 7, endAt: null })
    expect(store.get('p2')?.remaining).toBe(12)
    store.start('p1', 7)
    vi.advanceTimersByTime(2000)
    expect(store.get('p1')?.remaining).toBe(5)
  })

  it('รีเซ็ตแล้วกลับไปเป็นยังไม่เริ่ม', () => {
    const store = createTimerStore({ onExpire: vi.fn(), storage: null })
    store.start('p1', 10)
    store.reset('p1')
    expect(store.get('p1')).toBeUndefined()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('แจ้ง listener เฉพาะเมื่อวินาทีเปลี่ยน และ snapshot เดิมเมื่อไม่เปลี่ยน', () => {
    const store = createTimerStore({ onExpire: vi.fn(), storage: null })
    store.start('p1', 10)
    const listener = vi.fn()
    const unsubscribe = store.subscribe(listener)
    vi.advanceTimersByTime(2000)
    expect(listener).toHaveBeenCalledTimes(2)
    expect(store.get('p1')).toBe(store.get('p1'))
    unsubscribe()
    vi.advanceTimersByTime(2000)
    expect(listener).toHaveBeenCalledTimes(2)
  })

  it('รีเฟรชแล้วนับต่อจากเวลาจริง', () => {
    const storage = makeStorage()
    createTimerStore({ onExpire: vi.fn(), storage }).start('p1', 30)
    vi.setSystemTime(Date.now() + 12_000)
    const onExpire = vi.fn()
    const reloaded = createTimerStore({ onExpire, storage })
    expect(reloaded.get('p1')?.remaining).toBe(18)
    vi.advanceTimersByTime(18_000)
    expect(onExpire).toHaveBeenCalledTimes(1)
  })

  it('หมดเวลาระหว่างรีเฟรช → แสดงหมดเวลา ไม่ส่งเสียงย้อนหลัง', () => {
    const storage = makeStorage()
    createTimerStore({ onExpire: vi.fn(), storage }).start('p1', 5)
    vi.setSystemTime(Date.now() + 60_000)
    const onExpire = vi.fn()
    expect(createTimerStore({ onExpire, storage }).get('p1')).toEqual({ remaining: 0, endAt: null })
    expect(onExpire).not.toHaveBeenCalled()
  })

  it('ข้อมูลที่เก็บไว้เสีย → เริ่มใหม่', () => {
    for (const raw of ['{oops', 'null', '{"p1":{"remaining":"x"}}']) {
      const storage = { getItem: () => raw, setItem: vi.fn() }
      expect(createTimerStore({ onExpire: vi.fn(), storage }).get('p1')).toBeUndefined()
    }
  })
})
