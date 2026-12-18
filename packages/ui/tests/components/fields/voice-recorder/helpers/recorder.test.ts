import { afterEach, beforeEach, describe, expect, it, type Mock, vi } from 'vitest'

import { startRecording } from '../../../../../source/components/fields/voice-recorder/helpers/recorder.js'

interface FakeRecorder {
  mimeType: string
  onstop: (() => void) | null
  options: { audioBitsPerSecond?: number; mimeType?: string }
  ondataavailable: ((event: { data: Blob }) => void) | null
  pause: Mock<() => void>
  requestData: Mock<() => void>
  resume: Mock<() => void>
  start: Mock<() => void>
  state: 'inactive' | 'paused' | 'recording'
  stop: Mock<() => void>
}

const state = { last: undefined as FakeRecorder | undefined, supported: ['audio/mp4'] }

function lastRecorder(): FakeRecorder {
  if (!state.last) {
    throw new Error('Nothing was recording.')
  }

  return state.last
}

const FakeMediaRecorder = Object.assign(
  vi.fn(function Recorder(_stream: unknown, options: FakeRecorder['options']) {
    const recorder: FakeRecorder = {
      mimeType: options.mimeType ?? '',
      onstop: null,
      options,
      ondataavailable: null,
      pause: vi.fn(() => {
        recorder.state = 'paused'
      }),
      requestData: vi.fn(() => {
        recorder.ondataavailable?.({ data: new Blob(['sound']) })
      }),
      resume: vi.fn(() => {
        recorder.state = 'recording'
      }),
      start: vi.fn(() => {
        recorder.state = 'recording'
      }),
      state: 'inactive',
      stop: vi.fn(() => {
        recorder.requestData()
        recorder.state = 'inactive'
        recorder.onstop?.()
      }),
    }

    state.last = recorder

    return recorder
  }),
  { isTypeSupported: (type: string) => state.supported.includes(type) },
)

const fakes = {
  close: vi.fn(() => Promise.resolve()),
  levels: [0.25, -0.5] as number[],
  stopTrack: vi.fn(),
  track: new EventTarget(),
}

const FakeAudio = vi.fn(function Audio() {
  return {
    close: fakes.close,
    createAnalyser: () => ({
      fftSize: 0,
      frequencyBinCount: 2,
      getFloatTimeDomainData: (samples: Float32Array) => {
        samples.set(fakes.levels)
      },
    }),
    createMediaStreamSource: () => ({ connect: vi.fn() }),
  }
})

describe('voice recording', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    state.supported = ['audio/mp4']
    fakes.levels = [0.25, -0.5]
    fakes.track = Object.assign(new EventTarget(), { stop: fakes.stopTrack })
    vi.stubGlobal('MediaRecorder', FakeMediaRecorder)
    vi.stubGlobal('AudioContext', FakeAudio)
    Object.defineProperty(navigator, 'mediaDevices', {
      configurable: true,
      value: { getUserMedia: vi.fn(() => Promise.resolve({ getTracks: () => [fakes.track] })) },
    })
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    vi.clearAllMocks()
  })

  function options() {
    return { onEnd: vi.fn(), onFrame: vi.fn(), onProgress: vi.fn() }
  }

  it('records in the first format the browser supports', async () => {
    await startRecording(options())

    expect(lastRecorder().options).toEqual({
      audioBitsPerSecond: 128_000,
      mimeType: 'audio/mp4',
    })
    expect(lastRecorder().start).toHaveBeenCalled()
  })

  it('leaves the format to the browser when it supports none of them', async () => {
    state.supported = []
    await startRecording(options())

    expect(lastRecorder().options).toEqual({ audioBitsPerSecond: 128_000 })
  })

  it('rejects when there is no microphone to use', async () => {
    Object.defineProperty(navigator, 'mediaDevices', {
      configurable: true,
      value: { getUserMedia: vi.fn(() => Promise.reject(new Error('NotAllowedError'))) },
    })

    await expect(startRecording(options())).rejects.toThrow('NotAllowedError')
  })

  it('keeps the loudest of the last samples, newest last', async () => {
    const handlers = options()
    await startRecording(handlers)

    vi.advanceTimersByTime(20)
    const loudness = handlers.onFrame.mock.lastCall?.[0] as Float32Array

    expect(loudness).toHaveLength(500)
    expect(Array.from(loudness.slice(-3))).toEqual([0, 0.5, 0.5])
  })

  it('counts the time recorded, but not the time paused', async () => {
    const handlers = options()
    const recording = await startRecording(handlers)

    vi.advanceTimersByTime(2000)
    recording.pause()
    expect(lastRecorder().pause).toHaveBeenCalled()
    handlers.onFrame.mockClear()
    vi.advanceTimersByTime(5000)
    expect(handlers.onFrame).not.toHaveBeenCalled()

    recording.resume()
    handlers.onProgress.mockClear()
    vi.advanceTimersByTime(1000)

    const milliseconds = handlers.onProgress.mock.lastCall?.[0] as number

    expect(milliseconds).toBeGreaterThan(2900)
    expect(milliseconds).toBeLessThan(3100)
  })

  it('hands over the audio and lets go of the microphone when stopped', async () => {
    const handlers = options()
    const recording = await startRecording(handlers)

    recording.stop()

    const blob = handlers.onEnd.mock.lastCall?.[0] as Blob

    expect(blob).toBeInstanceOf(Blob)
    expect(blob.type).toBe('audio/mp4')
    expect(blob.size).toBeGreaterThan(0)
    expect(fakes.stopTrack).toHaveBeenCalled()
    expect(fakes.close).toHaveBeenCalled()

    handlers.onFrame.mockClear()
    vi.advanceTimersByTime(100)
    expect(handlers.onFrame).not.toHaveBeenCalled()
  })

  it('ends with what it has when the microphone goes away', async () => {
    const handlers = options()
    await startRecording(handlers)

    fakes.track.dispatchEvent(new Event('ended'))

    expect(handlers.onEnd).toHaveBeenCalledTimes(1)
  })

  it('lets go of everything without handing over audio when destroyed', async () => {
    const handlers = options()
    const recording = await startRecording(handlers)

    recording.destroy()

    expect(handlers.onEnd).not.toHaveBeenCalled()
    expect(lastRecorder().stop).toHaveBeenCalled()
    expect(fakes.stopTrack).toHaveBeenCalled()
    expect(fakes.close).toHaveBeenCalled()
  })
})
