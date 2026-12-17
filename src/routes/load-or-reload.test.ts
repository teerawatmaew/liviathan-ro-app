import { describe, it, expect, vi } from 'vitest'
import { loadOrReload } from './load-or-reload'

function makeEnv(online = true) {
  const data = new Map<string, string>()
  return {
    data,
    storage: {
      getItem: (k: string) => data.get(k) ?? null,
      setItem: (k: string, v: string) => void data.set(k, v),
      removeItem: (k: string) => void data.delete(k),
    },
    isOnline: () => online,
    reload: vi.fn(),
  }
}

const fail = () => Promise.reject(new Error('chunk หาย'))

describe('loadOrReload', () => {
  it('โหลดได้ → คืนหน้า ไม่รีเฟรช', async () => {
    const env = makeEnv()
    await expect(loadOrReload(async () => 'page', env)).resolves.toBe('page')
    expect(env.reload).not.toHaveBeenCalled()
  })

  it('ล้มเหลวครั้งแรก → รีเฟรช และยังไม่โยน error', async () => {
    const env = makeEnv()
    const settled = vi.fn()
    loadOrReload(fail, env).then(settled, settled)
    await vi.waitFor(() => expect(env.reload).toHaveBeenCalledTimes(1))
    expect(settled).not.toHaveBeenCalled()
  })

  it('ล้มเหลวซ้ำหลังรีเฟรช → โยน error ไม่รีเฟรชวน', async () => {
    const env = makeEnv()
    void loadOrReload(fail, env)
    await vi.waitFor(() => expect(env.reload).toHaveBeenCalledTimes(1))
    await expect(loadOrReload(fail, env)).rejects.toThrow('chunk หาย')
    expect(env.reload).toHaveBeenCalledTimes(1)
  })

  it('โหลดสำเร็จแล้วล้าง flag — deploy รอบถัดไปรีเฟรชได้อีก', async () => {
    const env = makeEnv()
    void loadOrReload(fail, env)
    await vi.waitFor(() => expect(env.reload).toHaveBeenCalledTimes(1))
    await loadOrReload(async () => 'page', env)
    expect(env.data.size).toBe(0)
  })

  it('ออฟไลน์ หรือ storage ใช้ไม่ได้ → โยน error ไม่รีเฟรช', async () => {
    const offline = makeEnv(false)
    await expect(loadOrReload(fail, offline)).rejects.toThrow()
    expect(offline.reload).not.toHaveBeenCalled()

    const blocked = makeEnv()
    blocked.storage.getItem = () => { throw new Error('SecurityError') }
    await expect(loadOrReload(fail, blocked)).rejects.toThrow('chunk หาย')
    expect(blocked.reload).not.toHaveBeenCalled()
  })
})
