let audioCtx: AudioContext | null = null

export function playBeep() {
  try {
    audioCtx ??= new (window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    const ctx = audioCtx
    void ctx.resume()
    const beep = (startTime: number) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'sine'
      osc.frequency.value = 880
      gain.gain.setValueAtTime(0.4, startTime)
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35)
      osc.start(startTime)
      osc.stop(startTime + 0.35)
    }
    beep(ctx.currentTime)
    beep(ctx.currentTime + 0.45)
    beep(ctx.currentTime + 0.9)
  } catch {
    // AudioContext not available
  }
}
