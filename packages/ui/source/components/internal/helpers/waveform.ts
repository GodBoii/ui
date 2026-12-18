/*
 * Adapted from the renderer of wavesurfer.js (https://wavesurfer.xyz).
 *
 * BSD 3-Clause License. Copyright (c) 2012-2023, katspaugh and contributors. All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without modification, are permitted
 * provided that the following conditions are met:
 *
 * * Redistributions of source code must retain the above copyright notice, this list of conditions
 *   and the following disclaimer.
 *
 * * Redistributions in binary form must reproduce the above copyright notice, this list of
 *   conditions and the following disclaimer in the documentation and/or other materials provided
 *   with the distribution.
 *
 * * Neither the name of the copyright holder nor the names of its contributors may be used to
 *   endorse or promote products derived from this software without specific prior written
 *   permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR
 * IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND
 * FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR
 * CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 * DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY,
 * WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY
 * WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */

/** One channel of a sound: the loudness at each point, from -1 to 1. */
export type WaveformChannel = ArrayLike<number>

export interface WaveformBars {
  /** Gap between bars, in pixels. */
  gap: number
  /** Height of the drawing, in pixels. */
  height: number
  /** Height the quietest bar keeps, in pixels. */
  minHeight: number
  /** Whether the loudest point fills the height. */
  normalize: boolean
  /** Corner radius of a bar, in pixels. */
  radius: number
  /** Width of a bar, in pixels. */
  width: number
  /** The loudness that fills the height. Defaults to the loudest point of the sound. */
  maxPeak?: number | undefined
}

/** The number of values a decoded channel is reduced to: far more than a wave has bars. */
const resolution = 8192

/** The sample rate a file is decoded at, which is all a wave needs. */
const sampleRate = 8000

const pixelRatio = () => Math.max(1, window.devicePixelRatio || 1)

/** The width a wave of at most `width` pixels takes, which holds a whole number of bars. */
export function fitWaveform(width: number, { gap, width: bar }: WaveformBars): number {
  const spacing = bar + gap

  return spacing === 0 ? width : Math.floor(width / spacing) * spacing
}

/** The loudest point of the channels. */
function loudest(channels: readonly WaveformChannel[]): number {
  let peak = 0

  for (const channel of channels) {
    for (const value of Array.from(channel)) {
      peak = Math.max(peak, Math.abs(value))
    }
  }

  return peak
}

/** Draws the bars of the channels on a canvas that is `width` by `bars.height` pixels. */
export function drawWaveform(
  canvas: HTMLCanvasElement,
  channels: readonly WaveformChannel[],
  bars: WaveformBars,
  width: number,
  color: string,
): void {
  const ratio = pixelRatio()
  const height = bars.height
  const drawn = fitWaveform(width, bars)

  canvas.width = Math.round(drawn * ratio)
  canvas.height = Math.round(height * ratio)
  canvas.style.width = `${String(drawn)}px`
  canvas.style.height = `${String(height)}px`

  const context = canvas.getContext('2d')
  const top = channels[0]

  if (!context || !top || canvas.width === 0 || canvas.height === 0) {
    return
  }

  // The second channel hangs below the middle, the first rises above it; one channel does both.
  const bottom = channels[1] ?? top
  const barWidth = bars.width * ratio
  const gap = bars.gap * ratio
  const spacing = barWidth + gap || 1
  const half = canvas.height / 2
  const minHeight = bars.minHeight * ratio
  const peak = bars.maxPeak ?? loudest(channels)
  const scale = bars.normalize && peak > 0 ? 1 / peak : 1
  const indexScale = top.length > 0 ? canvas.width / spacing / top.length : 0
  let previous = 0
  let upper = 0
  let lower = 0

  context.fillStyle = color
  context.beginPath()

  for (let index = 0; index <= top.length; index += 1) {
    const position = Math.round(index * indexScale)

    if (position > previous) {
      let rise = Math.round(upper * half * scale)
      const fall = Math.round(lower * half * scale)
      let total = rise + fall || 1

      if (total < minHeight) {
        total = minHeight
        rise = total / 2
      }

      if (bars.radius && 'roundRect' in context) {
        context.roundRect(previous * spacing, half - rise, barWidth, total, bars.radius)
      } else {
        context.rect(previous * spacing, half - rise, barWidth, total)
      }

      previous = position
      upper = 0
      lower = 0
    }

    upper = Math.max(upper, Math.abs(top[index] ?? 0))
    lower = Math.max(lower, Math.abs(bottom[index] ?? 0))
  }

  context.fill()
  context.closePath()
}

/** The most that a stretch of a channel reaches, for each of `count` stretches. */
function reduce(channel: Float32Array, count: number): Float32Array {
  if (channel.length <= count) {
    return channel
  }

  const reduced = new Float32Array(count)

  for (let index = 0; index < count; index += 1) {
    const from = Math.floor((index * channel.length) / count)
    const to = Math.floor(((index + 1) * channel.length) / count)
    let peak = 0

    for (let sample = from; sample < to; sample += 1) {
      peak = Math.max(peak, Math.abs(channel[sample] ?? 0))
    }

    reduced[index] = peak
  }

  return reduced
}

/** The first two channels of the sound at an address, reduced to what a wave needs. */
export async function loadWaveform(source: string, signal: AbortSignal): Promise<Float32Array[]> {
  const response = await fetch(source, { signal })

  if (!response.ok) {
    throw new Error(`The sound could not be read (${String(response.status)}).`)
  }

  const context = new AudioContext({ sampleRate })

  try {
    const decoded = await context.decodeAudioData(await response.arrayBuffer())

    return Array.from({ length: Math.min(2, decoded.numberOfChannels) }, (_, index) =>
      reduce(decoded.getChannelData(index), resolution),
    )
  } finally {
    if (context.state !== 'closed') {
      await context.close().catch(() => undefined)
    }
  }
}

/** Precomputed channels, scaled down to fit between -1 and 1 when they go past it. */
export function readPeaks(peaks: readonly (readonly number[])[]): Float32Array[] {
  const peak = loudest(peaks)

  return peaks
    .filter((channel) => channel.length > 0)
    .slice(0, 2)
    .map((channel) => Float32Array.from(channel, (value) => (peak > 1 ? value / peak : value)))
}
