import { createTimerStore } from './createTimerStore'
import { playBeep } from './playBeep'

function getSessionStorage(): Storage | null {
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}

/** ตัวเดียวทั้งแอป — อยู่ต่อเมื่อออกจากหน้า Central Lab */
export const timerStore = createTimerStore({ onExpire: playBeep, storage: getSessionStorage() })
