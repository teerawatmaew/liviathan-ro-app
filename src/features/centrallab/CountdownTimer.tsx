import { useSyncExternalStore } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { timerStore } from './timerStore'

interface Props {
  /** ใช้จำเวลาของตัวนี้ข้ามหน้า — ห้ามซ้ำกัน */
  id: string
  label: string
  initialSeconds: number
}

/** เวลาเก็บใน timerStore ไม่ใช่ใน component — สลับไปหน้าอื่นแล้วยังนับต่อและมีเสียงเตือน */
export default function CountdownTimer({ id, label, initialSeconds }: Props) {
  const timer = useSyncExternalStore(timerStore.subscribe, () => timerStore.get(id))
  const remaining = timer?.remaining ?? initialSeconds
  const running = timer !== undefined && timer.endAt !== null
  const expired = remaining === 0

  function handleToggle() {
    if (expired) return
    if (running) timerStore.pause(id)
    else timerStore.start(id, remaining)
  }

  const mm = String(Math.floor(remaining / 60)).padStart(2, '0')
  const ss = String(remaining % 60).padStart(2, '0')
  const pct = (remaining / initialSeconds) * 100

  return (
    <Card className={cn('gap-2 py-3 sm:gap-4 sm:py-4', expired && 'ring-2 ring-destructive animate-pulse')}>
      <CardHeader className="px-2 sm:px-4">
        <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground text-center sm:text-left">
          {label}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-2 sm:px-4 space-y-2 sm:space-y-4">
        <div
          className={cn(
            'text-2xl sm:text-5xl font-mono font-bold text-center tabular-nums',
            expired && 'text-destructive',
          )}
          role="timer"
          aria-live="off"
        >
          {mm}:{ss}
        </div>

        <div className="h-1 rounded-full bg-muted overflow-hidden">
          <div
            className={cn('h-full rounded-full transition-[width] duration-300', expired ? 'bg-destructive' : 'bg-primary')}
            style={{ width: `${pct}%` }}
          />
        </div>

        {expired && (
          <p className="text-center text-xs font-semibold text-destructive" role="alert">
            หมดเวลา!
          </p>
        )}

        <div className="flex justify-center gap-1 sm:gap-2">
          <Button
            size="sm"
            variant={running ? 'outline' : 'default'}
            onClick={handleToggle}
            disabled={expired}
            aria-label={running ? `หยุด ${label}` : `เริ่ม ${label}`}
          >
            {running ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            <span className="hidden sm:inline">{running ? 'หยุด' : 'เริ่ม'}</span>
          </Button>
          <Button size="sm" variant="ghost" onClick={() => timerStore.reset(id)} aria-label={`รีเซ็ต ${label}`}>
            <RotateCcw className="size-3.5" />
            <span className="hidden sm:inline">รีเซ็ต</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
