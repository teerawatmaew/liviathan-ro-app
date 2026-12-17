import { useState, useCallback } from 'react'
import { parseStored } from '@/lib/parse-stored'

/**
 * Drop-in replacement for useState that persists state to localStorage.
 * API is identical: const [value, setValue] = useLocalStorage('key', initialValue)
 *
 * ค่าที่เก็บไว้ผิดชนิดจะถูกแทนด้วย initialValue (ดู parseStored)
 * sanitize: ตรวจเพิ่มตอนโหลดครั้งแรก — รายการ (array) ต้องส่งมาเพื่อกรองสมาชิกที่ใช้ไม่ได้
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  sanitize?: (stored: T) => T,
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const value = parseStored(window.localStorage.getItem(key), initialValue)
      return sanitize ? sanitize(value) : value
    } catch {
      return initialValue
    }
  })

  const setValue: React.Dispatch<React.SetStateAction<T>> = useCallback(
    (value) => {
      setStoredValue((prev) => {
        const next =
          typeof value === 'function' ? (value as (prev: T) => T)(prev) : value
        try {
          window.localStorage.setItem(key, JSON.stringify(next))
        } catch {
          // quota exceeded — silently ignore
        }
        return next
      })
    },
    [key],
  )

  return [storedValue, setValue]
}
