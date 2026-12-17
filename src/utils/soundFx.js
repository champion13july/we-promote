let audioCtx = null

function getCtx() {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (Ctx) audioCtx = new Ctx()
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function playLaunchChime() {
  const ctx = getCtx()
  if (!ctx) return

  const now = ctx.currentTime
  const notes = [261.63, 329.63, 392.0, 523.25] // C4 E4 G4 C5 warm chord
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now + i * 0.05)

    gain.gain.setValueAtTime(0.0001, now + i * 0.05)
    gain.gain.exponentialRampToValueAtTime(0.06, now + i * 0.05 + 0.06)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.55)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now + i * 0.05)
    osc.stop(now + i * 0.05 + 0.6)
  })
}

export function playTick() {
  const ctx = getCtx()
  if (!ctx) return

  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(520, now)
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.045)

  gain.gain.setValueAtTime(0.04, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(now)
  osc.stop(now + 0.055)
}
