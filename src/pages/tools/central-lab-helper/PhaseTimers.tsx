import CountdownTimer from '@/features/centrallab/CountdownTimer'

export default function PhaseTimers() {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-1">Phase Timer</h2>
      <p className="text-muted-foreground text-sm mb-4">
        จับเวลาแต่ละ phase — เมื่อหมดเวลาจะมีเสียงแจ้งเตือน แม้สลับไปหน้าอื่นในเว็บ
      </p>
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <CountdownTimer id="phase-1" label="Phase 1" initialSeconds={110} />
        <CountdownTimer id="phase-2" label="Phase 2" initialSeconds={80} />
        <CountdownTimer id="phase-3" label="Phase 3" initialSeconds={140} />
      </div>
    </div>
  )
}
