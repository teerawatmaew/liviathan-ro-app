import { useSyncExternalStore } from 'react'
import type { PriceBook } from './createPriceStore'
import { priceStore } from './priceStore'

/** ราคากลางที่ทุกเครื่องมือใช้ร่วมกัน — แก้ราคาผ่าน <PriceInput> หรือ priceStore.set */
export function usePrices(): PriceBook {
  return useSyncExternalStore(priceStore.subscribe, priceStore.get)
}
