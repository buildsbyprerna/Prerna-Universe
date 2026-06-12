// Generates a soft chime using Web Audio API — no file needed
let ctx: AudioContext | null = null

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
  return ctx
}

export function playChime(freq = 528, duration = 1.4, volume = 0.18) {
  try {
    const ac = getCtx()
    const osc = ac.createOscillator()
    const gain = ac.createGain()
    const reverb = ac.createGain()

    osc.connect(gain)
    gain.connect(reverb)
    reverb.connect(ac.destination)

    osc.frequency.value = freq
    osc.type = 'sine'

    // Soft attack, long decay — like a singing bowl
    gain.gain.setValueAtTime(0, ac.currentTime)
    gain.gain.linearRampToValueAtTime(volume, ac.currentTime + 0.04)
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration)

    // Subtle harmonic
    const osc2 = ac.createOscillator()
    const gain2 = ac.createGain()
    osc2.connect(gain2)
    gain2.connect(ac.destination)
    osc2.frequency.value = freq * 2.01
    osc2.type = 'sine'
    gain2.gain.setValueAtTime(0, ac.currentTime)
    gain2.gain.linearRampToValueAtTime(volume * 0.3, ac.currentTime + 0.03)
    gain2.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration * 0.6)

    osc.start(ac.currentTime)
    osc.stop(ac.currentTime + duration)
    osc2.start(ac.currentTime)
    osc2.stop(ac.currentTime + duration * 0.6)
  } catch {}
}

export function playConstellationPulse() {
  // Lower, more dramatic tone for constellation unlock
  playChime(396, 2.2, 0.14)
  setTimeout(() => playChime(528, 1.8, 0.1), 200)
  setTimeout(() => playChime(639, 1.4, 0.08), 420)
}