export type SoundEvent =
  | 'section:enter'
  | 'project:hover'
  | 'tag:hover'
  | 'contact:copy'
  | 'easter:found'
  | 'ambient:note'
  | 'hero:drone'
  | 'hero:drone:release'

export const SOUND_STORAGE_KEY = 'portfolio:sound'
export const SOUND_CROSSFADE_SECONDS = 0.8

const AMBIENT_SCALE = ['C3', 'E3', 'G3', 'A3', 'C4', 'E4'] as const

const HOVER_COOLDOWN_MS = 120

type ToneModule = typeof import('tone')

interface SoundEngine {
  play: (event: SoundEvent) => void
  fadeMaster: (volume: number, duration?: number) => Promise<void>
  dispose: () => Promise<void>
}

let engine: SoundEngine | null = null
let enginePromise: Promise<SoundEngine> | null = null
let lastHoverAt = 0

export const isMobileDevice = (): boolean => {
  if (typeof navigator === 'undefined') {
    return false
  }

  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
}

export const readSoundPreference = (): boolean => {
  if (typeof window === 'undefined') {
    return false
  }

  return window.localStorage.getItem(SOUND_STORAGE_KEY) === 'true'
}

export const writeSoundPreference = (enabled: boolean): void => {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(SOUND_STORAGE_KEY, String(enabled))
}

const pickAmbientNote = (): string => {
  const index = Math.floor(Math.random() * AMBIENT_SCALE.length)
  return AMBIENT_SCALE[index] ?? 'C4'
}

const createEngine = async (): Promise<SoundEngine> => {
  const Tone = await import('tone')
  await Tone.start()

  const master = new Tone.Gain(0).toDestination()
  const reverb = new Tone.Reverb({ decay: 8, wet: 0.85 }).connect(master)
  const ambientBus = new Tone.Gain(Tone.dbToGain(-28)).connect(reverb)

  const ambientSynth = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: 'sine' },
    envelope: { attack: 2, decay: 1, sustain: 0.5, release: 4 },
  }).connect(ambientBus)

  const interactionBus = new Tone.Gain(1).connect(master)

  const sectionChord = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: 'sine' },
    envelope: { attack: 0.8, decay: 0.6, sustain: 0.3, release: 1.2 },
  }).connect(new Tone.Gain(Tone.dbToGain(-32)).connect(interactionBus))

  const projectSynth = new Tone.Synth({
    oscillator: { type: 'sine' },
    envelope: { attack: 0.01, decay: 0.15, sustain: 0, release: 0.05 },
  }).connect(new Tone.Gain(Tone.dbToGain(-28)).connect(interactionBus))

  const tagSynth = new Tone.MembraneSynth({
    envelope: { attack: 0.001, decay: 0.02, sustain: 0, release: 0.01 },
  }).connect(new Tone.Gain(Tone.dbToGain(-24)).connect(interactionBus))

  const chimeSynth = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: 'sine' },
    envelope: { attack: 0.01, decay: 0.2, sustain: 0, release: 0.3 },
  }).connect(new Tone.Gain(Tone.dbToGain(-26)).connect(interactionBus))

  const easterSynth = new Tone.Synth({
    oscillator: { type: 'triangle' },
    envelope: { attack: 0.01, decay: 0.1, sustain: 0.1, release: 0.2 },
  }).connect(new Tone.Gain(Tone.dbToGain(-22)).connect(interactionBus))

  const heroDrone = new Tone.Synth({
    oscillator: { type: 'sine' },
    envelope: { attack: 4, decay: 0.1, sustain: 1, release: 3 },
  }).connect(new Tone.Gain(Tone.dbToGain(-38)).connect(reverb))

  await reverb.generate()

  const play = (event: SoundEvent): void => {
    const now = performance.now()

    if (event === 'project:hover' || event === 'tag:hover') {
      if (now - lastHoverAt < HOVER_COOLDOWN_MS) {
        return
      }

      lastHoverAt = now
    }

    switch (event) {
      case 'section:enter':
        sectionChord.triggerAttackRelease(['C3', 'E3', 'G3'], '2.5')
        break
      case 'project:hover':
        projectSynth.triggerAttackRelease('E5', '0.2')
        break
      case 'tag:hover':
        tagSynth.triggerAttackRelease('C2', '0.03')
        break
      case 'contact:copy':
        chimeSynth.triggerAttackRelease(['G4', 'C5'], '0.35')
        break
      case 'easter:found':
        easterSynth.triggerAttackRelease('A4', '0.12')
        window.setTimeout(() => {
          easterSynth.triggerAttackRelease('C5', '0.12')
        }, 120)
        window.setTimeout(() => {
          easterSynth.triggerAttackRelease('E5', '0.2')
        }, 240)
        break
      case 'ambient:note':
        ambientSynth.triggerAttackRelease(pickAmbientNote(), '6')
        break
      case 'hero:drone':
        heroDrone.triggerAttack('A1')
        break
      case 'hero:drone:release':
        heroDrone.triggerRelease()
        break
      default:
        break
    }
  }

  const fadeMaster = async (
    volume: number,
    duration = SOUND_CROSSFADE_SECONDS,
  ): Promise<void> => {
    master.gain.rampTo(volume <= 0 ? 0 : volume, duration)
  }

  const dispose = async (): Promise<void> => {
    ambientSynth.dispose()
    sectionChord.dispose()
    projectSynth.dispose()
    tagSynth.dispose()
    chimeSynth.dispose()
    easterSynth.dispose()
    heroDrone.dispose()
    reverb.dispose()
    ambientBus.dispose()
    interactionBus.dispose()
    master.dispose()
    await Tone.getTransport().stop()
  }

  return { play, fadeMaster, dispose }
}

export const ensureSoundEngine = async (): Promise<SoundEngine> => {
  if (engine) {
    return engine
  }

  if (!enginePromise) {
    enginePromise = createEngine().then((instance) => {
      engine = instance
      return instance
    })
  }

  return enginePromise
}

export const playSoundEvent = (event: SoundEvent): void => {
  engine?.play(event)
}

export const fadeSoundMaster = async (volume: number): Promise<void> => {
  const instance = await ensureSoundEngine()
  await instance.fadeMaster(volume)
}

export const disposeSoundEngine = async (): Promise<void> => {
  if (!engine) {
    enginePromise = null
    return
  }

  await engine.dispose()
  engine = null
  enginePromise = null
}
