/*
 * Adapted from the record plugin of wavesurfer.js (https://wavesurfer.xyz).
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

/** The values the live wave keeps: the loudness every 10 ms over the last five seconds. */
export const liveWindow = 500

const mimeTypes = ['audio/webm', 'audio/wav', 'audio/mpeg', 'audio/mp4', 'audio/mp3']

export interface RecordingOptions {
  /** Gets the loudness of the last five seconds, from 0 to 1, with the newest last. */
  onFrame: (loudness: Float32Array) => void
  /** Gets the milliseconds recorded, on every animation frame while recording. */
  onProgress: (milliseconds: number) => void
  /** Gets the audio once the recording is stopped, from the person or from the microphone. */
  onEnd: (recording: Blob) => void
}

export interface Recording {
  /** Lets go of the microphone without handing over any audio. */
  destroy: () => void
  pause: () => void
  resume: () => void
  /** Stops recording. The audio arrives at `onEnd`. */
  stop: () => void
}

/** Asks for the microphone and starts recording. It rejects when there is none to use. */
export async function startRecording({
  onEnd,
  onFrame,
  onProgress,
}: RecordingOptions): Promise<Recording> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const audio = new AudioContext()
  const analyser = audio.createAnalyser()

  audio.createMediaStreamSource(stream).connect(analyser)
  analyser.fftSize = 32

  const samples = new Float32Array(analyser.frequencyBinCount)
  const loudness = new Float32Array(liveWindow)
  const mimeType = mimeTypes.find((type) => MediaRecorder.isTypeSupported(type))
  const recorder = new MediaRecorder(stream, {
    audioBitsPerSecond: 128_000,
    ...(mimeType && { mimeType }),
  })
  const chunks: Blob[] = []
  let paused = false
  let recorded = 0
  let resumedAt = performance.now()
  let frame = 0
  let released = false

  const release = () => {
    if (released) {
      return
    }

    released = true
    cancelAnimationFrame(frame)
    clearInterval(listening)

    for (const track of stream.getTracks()) {
      track.stop()
    }

    void audio.close().catch(() => undefined)
  }

  const tick = () => {
    onProgress(recorded + performance.now() - resumedAt)
    frame = requestAnimationFrame(tick)
  }

  const listening = setInterval(() => {
    if (paused) {
      return
    }

    analyser.getFloatTimeDomainData(samples)
    loudness.copyWithin(0, 1)
    loudness[liveWindow - 1] = samples.reduce((peak, sample) => Math.max(peak, Math.abs(sample)), 0)
    onFrame(loudness)
  }, 10)
  const stop = () => {
    if (recorder.state !== 'inactive') {
      recorder.stop()
      cancelAnimationFrame(frame)
    }
  }

  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) {
      chunks.push(event.data)
    }
  }

  recorder.onstop = () => {
    const recording = new Blob(chunks, { type: recorder.mimeType })

    release()
    onEnd(recording)
  }

  // A microphone that is unplugged ends the recording with what it has.
  for (const track of stream.getTracks()) {
    track.addEventListener('ended', () => {
      if (recorder.state === 'inactive') {
        release()
      } else {
        stop()
      }
    })
  }

  recorder.start()
  resumedAt = performance.now()
  frame = requestAnimationFrame(tick)

  return {
    destroy: () => {
      recorder.ondataavailable = null
      recorder.onstop = null

      if (recorder.state !== 'inactive') {
        recorder.stop()
      }

      release()
    },
    pause: () => {
      if (recorder.state !== 'recording') {
        return
      }

      paused = true
      recorder.requestData()
      recorder.pause()
      cancelAnimationFrame(frame)
      recorded += performance.now() - resumedAt
    },
    resume: () => {
      if (recorder.state !== 'paused') {
        return
      }

      paused = false
      recorder.resume()
      resumedAt = performance.now()
      frame = requestAnimationFrame(tick)
    },
    stop,
  }
}
