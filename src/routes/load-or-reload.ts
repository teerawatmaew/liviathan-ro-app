const RELOAD_FLAG = 'lro-chunk-reloaded'

interface Env {
  storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>
  isOnline: () => boolean
  reload: () => void
}

/**
 * โหลดไฟล์ของหน้า — ถ้าโหลดไม่ได้ให้รีเฟรชหนึ่งครั้ง
 * ผู้ใช้ที่เปิดเว็บค้างไว้ตอน deploy จะถือชื่อไฟล์เก่าที่ไม่มีบน server แล้ว รีเฟรชจึงได้เวอร์ชันใหม่
 * flag ใน sessionStorage กันรีเฟรชวน: ล้มเหลวซ้ำหลังรีเฟรช → โยน error ให้ ErrorPage
 */
export async function loadOrReload<T>(load: () => Promise<T>, env: Env): Promise<T> {
  try {
    const page = await load()
    try {
      env.storage.removeItem(RELOAD_FLAG)
    } catch {
      // storage ใช้ไม่ได้ — ไม่กระทบการโหลดหน้า
    }
    return page
  } catch (error) {
    if (!env.isOnline() || !markReload(env.storage)) throw error
    env.reload()
    // ค้างไว้ที่ PageLoader จนกว่าหน้าจะรีเฟรช
    return new Promise<T>(() => {})
  }
}

/** คืน false ถ้าเคยรีเฟรชแล้ว หรือจำไม่ได้ว่าเคยหรือยัง */
function markReload(storage: Env['storage']): boolean {
  try {
    if (storage.getItem(RELOAD_FLAG) !== null) return false
    storage.setItem(RELOAD_FLAG, '1')
    return true
  } catch {
    return false
  }
}

/** ใช้ครอบ import() ใน lazy() ของทุกหน้า: lazy(withReload(() => import('…'))) */
export function withReload<T>(load: () => Promise<T>): () => Promise<T> {
  return () =>
    loadOrReload(load, {
      // อ่าน sessionStorage ตอนใช้ เพราะบางเบราว์เซอร์โยน error ตั้งแต่เข้าถึง
      storage: {
        getItem: (key) => window.sessionStorage.getItem(key),
        setItem: (key, value) => window.sessionStorage.setItem(key, value),
        removeItem: (key) => window.sessionStorage.removeItem(key),
      },
      isOnline: () => navigator.onLine,
      reload: () => window.location.reload(),
    })
}
