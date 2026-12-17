import { createPriceStore, PRICES_KEY } from './createPriceStore'

function getLocalStorage(): Storage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

/** ตัวเดียวทั้งแอป — component อ่านผ่าน usePrices() */
export const priceStore = createPriceStore(getLocalStorage())

window.addEventListener('storage', (e) => {
  // key เป็น null เมื่อแท็บอื่นล้าง storage ทั้งหมด
  if (e.key === PRICES_KEY || e.key === null) priceStore.reload()
})
