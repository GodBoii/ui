import {
  type PointerEvent,
  type ReactElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import {
  drawWaveform,
  loadWaveform,
  readPeaks,
  type WaveformBars,
} from '../../../internal/helpers/waveform.js'
import { useMediaContext } from '../../../internal/primitives/media/context.js'
import { formatTime } from '../../../internal/primitives/media/format.js'
import { useMediaStore } from '../../../internal/primitives/media/player.js'
import { TimeSlider } from '../../../internal/primitives/media/time-slider.js'
import { usePlaylist } from '../context.js'
import type { AudioPlayerWaveformProps } from '../types.js'

const bars = { gap: 2, minHeight: 2, normalize: true, radius: 2, width: 2 } as const

/**
 * The shape of the audio, where a click, a drag, or the arrow keys seek. It
 * becomes a plain seek bar when the file cannot be read, such as one served from
 * another origin without CORS, and for live streams.
 */
export function Waveform({
  className,
  height = 56,
  peaks,
}: AudioPlayerWaveformProps): ReactElement {
  const { labels, mediaElement, seekSeconds } = useMediaContext()
  const { index, tracks } = usePlaylist()
  const track = tracks[index]
  const source = useMediaStore((state) => state.currentSrc)
  const currentTime = useMediaStore((state) => state.currentTime)
  const duration = useMediaStore((state) => state.duration)
  const seek = useMediaStore((state) => state.seek)
  const container = useRef<HTMLDivElement>(null)
  const waveCanvas = useRef<HTMLCanvasElement>(null)
  const progressCanvas = useRef<HTMLCanvasElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const [failedSource, setFailedSource] = useState<string | null>(null)
  const [channels, setChannels] = useState<Float32Array[] | null>(null)
  const [width, setWidth] = useState(0)
  // The canvas cannot use the tokens itself, so it takes the colors CSS resolved.
  const [colors, setColors] = useState({ played: '', wave: '' })
  // A new array with the same values must not redraw the wave; a new source does.
  const data = useRef({ peaks, duration: track?.duration })

  data.current = { peaks: peaks ?? track?.peaks, duration: track?.duration }
  const peaksOfTrack = peaks ?? track?.peaks
  const live = duration === Number.POSITIVE_INFINITY
  const failed = failedSource !== null && failedSource === source

  useEffect(() => {
    if (!source || live) {
      return undefined
    }

    if (peaksOfTrack) {
      setChannels(readPeaks(peaksOfTrack))

      return undefined
    }

    const controller = new AbortController()

    setChannels(null)
    loadWaveform(source, controller.signal).then(setChannels, () => {
      if (!controller.signal.aborted) {
        setFailedSource(source)
      }
    })

    return () => {
      controller.abort()
    }
  }, [live, peaksOfTrack, source])

  useLayoutEffect(() => {
    const element = container.current

    if (!element) {
      return undefined
    }

    const read = () => {
      const style = getComputedStyle(element)
      const played = style.textDecorationColor
      const wave = style.color

      setColors((previous) =>
        previous.played === played && previous.wave === wave ? previous : { played, wave },
      )
    }

    const resize = new ResizeObserver((entries) => {
      setWidth(entries[0]?.contentRect.width ?? 0)
    })
    const theme = new MutationObserver(read)

    read()
    setWidth(element.getBoundingClientRect().width)
    resize.observe(element)
    theme.observe(document.documentElement, {
      attributeFilter: ['data-mode', 'data-theme', 'class'],
    })
    if (document.body) {
      theme.observe(document.body, {
        attributeFilter: ['data-mode', 'data-theme', 'class'],
      })
    }

    return () => {
      resize.disconnect()
      theme.disconnect()
    }
  }, [failed, live])

  useLayoutEffect(() => {
    if (!channels || !waveCanvas.current || !progressCanvas.current) {
      return
    }

    const drawing: WaveformBars = { ...bars, height }

    drawWaveform(waveCanvas.current, channels, drawing, width, colors.wave)
    drawWaveform(progressCanvas.current, channels, drawing, width, colors.played)
  }, [channels, colors, height, width])

  // The played part follows the sound smoothly while it plays, not once for each time update.
  useEffect(() => {
    const media = mediaElement
    let frame = 0

    if (!media) {
      return undefined
    }

    const show = () => {
      const total = Number.isFinite(media.duration) ? media.duration : (data.current.duration ?? 0)
      const share = total > 0 ? Math.min(1, Math.max(0, media.currentTime / total)) : 0

      if (progress.current) {
        progress.current.style.width = `${String(share * 100)}%`
      }
    }

    const follow = () => {
      show()
      frame = requestAnimationFrame(follow)
    }

    const stop = () => {
      cancelAnimationFrame(frame)
      show()
    }

    const play = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(follow)
    }

    const events = ['durationchange', 'loadedmetadata', 'seeked', 'timeupdate'] as const

    for (const event of events) {
      media.addEventListener(event, show)
    }

    media.addEventListener('playing', play)
    media.addEventListener('pause', stop)
    media.addEventListener('ended', stop)
    show()

    if (!media.paused) {
      play()
    }

    return () => {
      cancelAnimationFrame(frame)

      for (const event of events) {
        media.removeEventListener(event, show)
      }

      media.removeEventListener('playing', play)
      media.removeEventListener('pause', stop)
      media.removeEventListener('ended', stop)
    }
  }, [mediaElement, failed, live])

  if (failed || live) {
    return <TimeSlider className={className} />
  }

  const length = Number.isFinite(duration) ? duration : 0

  // A press or a drag along the wave seeks to the point under the pointer.
  const seekTo = (event: PointerEvent<HTMLDivElement>) => {
    const { left, width: span } = event.currentTarget.getBoundingClientRect()
    const share = span > 0 ? Math.min(1, Math.max(0, (event.clientX - left) / span)) : 0

    void seek(share * length).catch(() => undefined)
  }

  return (
    <div
      ref={container}
      className={classNames('m4x-audio-player__waveform', className)}
      style={{ minBlockSize: height }}
      role="slider"
      tabIndex={0}
      aria-label={labels.seek}
      aria-valuemin={0}
      aria-valuemax={Math.round(length)}
      aria-valuenow={Math.round(currentTime)}
      aria-valuetext={`${formatTime(currentTime)} / ${formatTime(length)}`}
      onPointerDown={(event) => {
        if (event.button !== 0) {
          return
        }

        dragging.current = true
        if ('setPointerCapture' in event.currentTarget) {
          event.currentTarget.setPointerCapture(event.pointerId)
        }

        seekTo(event)
      }}
      onPointerMove={(event) => {
        if (dragging.current) {
          seekTo(event)
        }
      }}
      onPointerUp={(event) => {
        dragging.current = false
        if (
          'hasPointerCapture' in event.currentTarget &&
          event.currentTarget.hasPointerCapture(event.pointerId)
        ) {
          event.currentTarget.releasePointerCapture(event.pointerId)
        }
      }}
      onPointerCancel={() => {
        dragging.current = false
      }}
      onKeyDown={(event) => {
        const targets: { [key: string]: number | undefined } = {
          ArrowLeft: currentTime - seekSeconds,
          ArrowDown: currentTime - seekSeconds,
          ArrowRight: currentTime + seekSeconds,
          ArrowUp: currentTime + seekSeconds,
          Home: 0,
          End: length,
        }
        const target = targets[event.key]

        if (target !== undefined) {
          // Handled here, so the player's hotkeys must not move it a second time.
          event.preventDefault()
          void seek(Math.min(Math.max(target, 0), length)).catch(() => undefined)
        }
      }}
    >
      <canvas ref={waveCanvas} className="m4x-audio-player__wave" aria-hidden />
      <div ref={progress} className="m4x-audio-player__played" aria-hidden>
        <canvas ref={progressCanvas} className="m4x-audio-player__wave" />
      </div>
    </div>
  )
}
