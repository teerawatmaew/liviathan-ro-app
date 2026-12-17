import { parseStored } from '@/lib/parse-stored'
import { migrateLegacyPrices } from './migrateLegacyPrices'

export const PRICES_KEY = 'lro-prices'

/** ชื่อไอเทมในเกม → ข้อความที่ผู้ใช้กรอก (ยังไม่กรอก = ไม่มี key หรือ '') อ่านเป็นตัวเลขด้วย parsePrice */
export type PriceBook = Readonly<Partial<Record<string, string>>>

/**
 * ราคากลางที่ทุกเครื่องมือใช้ร่วมกัน
 * อยู่นอก React เพราะหลาย component ในหน้าเดียวกัน (และหลายแท็บ) ต้องเห็นราคาเดียวกันทันที
 */
export function createPriceStore(storage: Pick<Storage, 'getItem' | 'setItem'> | null) {
  let prices: PriceBook = load()
  const listeners = new Set<() => void>()

  function load(): PriceBook {
    if (!storage) return {}
    try {
      const raw = storage.getItem(PRICES_KEY)
      if (raw === null) return migrateLegacyPrices(storage, PRICES_KEY)
      const stored: Record<string, unknown> = parseStored(raw, {})
      return Object.fromEntries(
        Object.entries(stored).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
      )
    } catch {
      return {}
    }
  }

  function replace(next: PriceBook) {
    prices = next
    listeners.forEach((notify) => notify())
  }

  return {
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    get: (): PriceBook => prices,
    set(name: string, raw: string) {
      replace({ ...prices, [name]: raw })
      try {
        storage?.setItem(PRICES_KEY, JSON.stringify(prices))
      } catch {
        // quota exceeded — ใช้ราคาต่อได้ในรอบนี้ แค่ไม่ถูกจำ
      }
    },
    /** อ่านใหม่เมื่อแท็บอื่นแก้ราคา */
    reload: () => replace(load()),
  }
}
