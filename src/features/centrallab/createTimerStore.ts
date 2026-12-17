const STORAGE_KEY = 'lro-lab-timers'

export interface TimerState {
  /** วินาทีที่เหลือ */
  readonly remaining: number
  /** เวลาสิ้นสุดจริง (ms) — null = หยุดอยู่ */
  readonly endAt: number | null
}

type Timers = Readonly<Record<string, TimerState>>

interface Env {
  onExpire: () => void
  /** sessionStorage — เวลาอยู่ต่อเมื่อรีเฟรช แต่ไม่ค้างข้ามวันเมื่อปิดแท็บ */
  storage: Pick<Storage, 'getItem' | 'setItem'> | null
}

function secondsLeft(endAt: number): number {
  return Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
}

function isTimerState(value: unknown): value is TimerState {
  if (typeof value !== 'object' || value === null) return false
  const { remaining, endAt } = value as Record<string, unknown>
  return typeof remaining === 'number' && (endAt === null || typeof endAt === 'number')
}

/**
 * ตัวนับถอยหลังที่อยู่นอก React จึงนับต่อและเรียก onExpire ได้แม้ไม่มี component แสดงอยู่
 * นับจากเวลาสิ้นสุดจริง (Date.now) แทนการลบทีละ 1 วินาที เพื่อไม่ให้เพี้ยนเมื่อแท็บอยู่เบื้องหลัง
 */
export function createTimerStore({ onExpire, storage }: Env) {
  let timers: Timers = load()
  let intervalId: ReturnType<typeof setInterval> | null = null
  const listeners = new Set<() => void>()

  function load(): Timers {
    try {
      const stored: unknown = JSON.parse(storage?.getItem(STORAGE_KEY) ?? '{}')
      if (typeof stored !== 'object' || stored === null) return {}
      return Object.fromEntries(
        Object.entries(stored)
          .filter((entry): entry is [string, TimerState] => isTimerState(entry[1]))
          .map(([id, timer]) => [id, refresh(timer)]),
      )
    } catch {
      return {}
    }
  }

  function refresh(timer: TimerState): TimerState {
    if (timer.endAt === null) return timer
    const remaining = secondsLeft(timer.endAt)
    if (remaining === timer.remaining && remaining > 0) return timer
    return { remaining, endAt: remaining === 0 ? null : timer.endAt }
  }

  function update(next: Timers) {
    timers = next
    try {
      storage?.setItem(STORAGE_KEY, JSON.stringify(timers))
    } catch {
      // quota exceeded — นับต่อได้ แค่ไม่จำข้ามการรีเฟรช
    }
    syncInterval()
    listeners.forEach((notify) => notify())
  }

  function syncInterval() {
    const anyRunning = Object.values(timers).some((t) => t.endAt !== null)
    if (anyRunning && intervalId === null) {
      intervalId = setInterval(tick, 250)
    } else if (!anyRunning && intervalId !== null) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  function tick() {
    const before = timers
    const next: Timers = Object.fromEntries(Object.entries(before).map(([id, t]) => [id, refresh(t)]))
    const ids = Object.keys(next)
    if (ids.every((id) => next[id] === before[id])) return
    update(next)
    if (ids.some((id) => before[id].endAt !== null && next[id].endAt === null)) onExpire()
  }

  syncInterval()

  return {
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    /** undefined = ยังไม่เคยเริ่ม หรือถูกรีเซ็ตแล้ว */
    get: (id: string): TimerState | undefined => timers[id],
    start(id: string, remaining: number) {
      update({ ...timers, [id]: { remaining, endAt: Date.now() + remaining * 1000 } })
    },
    pause(id: string) {
      const timer = timers[id]
      if (!timer || timer.endAt === null) return
      update({ ...timers, [id]: { remaining: secondsLeft(timer.endAt), endAt: null } })
    },
    reset(id: string) {
      update(Object.fromEntries(Object.entries(timers).filter(([key]) => key !== id)))
    },
  }
}
