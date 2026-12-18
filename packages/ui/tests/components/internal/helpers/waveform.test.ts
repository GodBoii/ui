import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  drawWaveform,
  fitWaveform,
  loadWaveform,
  readPeaks,
} from '../../../../source/components/internal/helpers/waveform.js'

const bars = { gap: 2, height: 32, minHeight: 2, normalize: true, radius: 2, width: 2 }

function draw(channels: number[][], options = bars, width = 40) {
  const rects: number[][] = []
  const canvas = document.createElement('canvas')
  vi.spyOn(canvas, 'getContext').mockReturnValue({
    beginPath: vi.fn(),
    closePath: vi.fn(),
    fill: vi.fn(),
    rect: vi.fn(),
    roundRect: (...rect: number[]) => rects.push(rect),
  } as unknown as CanvasRenderingContext2D)
  drawWaveform(canvas, channels, options, width, '#000')

  return { canvas, rects }
}

describe('waveform', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('holds a whole number of bars', () => {
    expect(fitWaveform(41, bars)).toBe(40)
    expect(fitWaveform(3, bars)).toBe(0)
  })

  it('draws a bar for every step of the width, as tall as the loudest point there', () => {
    const { canvas, rects } = draw([[0, 1, 0.5, 0.25]], bars, 16)

    expect(canvas.width).toBe(16)
    expect(canvas.height).toBe(32)
    // Four bars of two pixels with a gap of two; the loudest fills the height.
    expect(rects).toEqual([
      [0, 15, 2, 2, 2],
      [4, 0, 2, 32, 2],
      [8, 8, 2, 16, 2],
      [12, 12, 2, 8, 2],
    ])
  })

  it('hangs the second channel below the middle', () => {
    const { rects } = draw(
      [
        [1, 0],
        [0.5, 0],
      ],
      bars,
      8,
    )

    expect(rects[0]).toEqual([0, 0, 2, 24, 2])
  })

  it('does not stretch the quietest sound when it is not asked to', () => {
    const { rects } = draw([[0.5]], { ...bars, normalize: false }, 4)

    expect(rects).toEqual([[0, 8, 2, 16, 2]])
  })

  it('draws nothing where there is no room or no sound', () => {
    expect(draw([[1]], bars, 2).rects).toEqual([])
    expect(draw([], bars).rects).toEqual([])
  })

  it('scales peaks that go past the range', () => {
    expect(readPeaks([[0, 2, -4], []])).toEqual([Float32Array.from([0, 0.5, -1])])
    expect(readPeaks([[0.5, -1]])).toEqual([Float32Array.from([0.5, -1])])
  })

  it('reads the first two channels of a file, decoded at a low rate', async () => {
    const close = vi.fn(() => Promise.resolve())
    const context = vi.fn(function Context() {
      return {
        close,
        decodeAudioData: () =>
          Promise.resolve({
            getChannelData: (index: number) => Float32Array.from([index, -1]),
            numberOfChannels: 3,
          }),
        state: 'running',
      }
    })
    vi.stubGlobal('AudioContext', context)
    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve({ arrayBuffer: () => Promise.resolve(new ArrayBuffer(1)), ok: true }),
      ),
    )

    const channels = await loadWaveform('/one.mp3', new AbortController().signal)

    expect(context).toHaveBeenCalledWith({ sampleRate: 8000 })
    expect(channels).toEqual([Float32Array.from([0, -1]), Float32Array.from([1, -1])])
    expect(close).toHaveBeenCalled()
  })

  it('fails when the file cannot be fetched', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ ok: false, status: 404 })),
    )

    await expect(loadWaveform('/missing.mp3', new AbortController().signal)).rejects.toThrow('404')
  })
})
