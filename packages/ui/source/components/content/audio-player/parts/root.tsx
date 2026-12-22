import { type ReactElement, useEffect, useRef, useState } from 'react'

import { omitUndefined } from '../../../internal/helpers/omit-undefined.js'
import { MediaRoot } from '../../../internal/primitives/media/root.js'
import { playlistContext } from '../context.js'
import type { AudioPlayerRootProps } from '../types.js'

export function Root({
  artist,
  artwork,
  children,
  defaultTrackIndex = 0,
  onTrackIndexChange,
  title,
  trackIndex,
  tracks = [],
  ...props
}: AudioPlayerRootProps): ReactElement {
  const [uncontrolledIndex, setUncontrolledIndex] = useState(defaultTrackIndex)
  const index = Math.min(
    Math.max(trackIndex ?? uncontrolledIndex, 0),
    Math.max(tracks.length - 1, 0),
  )
  const track = tracks[index]
  const audio = useRef<HTMLAudioElement>(null)
  const pendingPlay = useRef<(() => void) | null>(null)

  useEffect(
    () => () => {
      pendingPlay.current?.()
    },
    [],
  )

  const select = (next: number) => {
    if (next < 0 || next >= tracks.length || next === index) {
      return
    }

    // A change made while playing, or by the end of a track, goes on playing.
    const element = audio.current

    pendingPlay.current?.()

    if (element && (!element.paused || element.ended)) {
      const play = () => {
        pendingPlay.current = null
        void element.play().catch(() => undefined)
      }

      element.addEventListener('loadedmetadata', play, { once: true })
      pendingPlay.current = () => {
        element.removeEventListener('loadedmetadata', play)
        pendingPlay.current = null
      }
    }

    setUncontrolledIndex(next)
    onTrackIndexChange?.(next)
  }

  const current = {
    title: track?.title ?? title,
    artist: track?.artist ?? artist,
    artwork: track?.artwork ?? artwork,
  }

  return (
    <playlistContext.Provider value={{ ...current, audio, index, select, tracks }}>
      <MediaRoot
        {...props}
        {...omitUndefined(current)}
        {...omitUndefined({
          onNext:
            index < tracks.length - 1
              ? () => {
                  select(index + 1)
                }
              : undefined,
          onPrevious:
            index > 0
              ? () => {
                  select(index - 1)
                }
              : undefined,
        })}
        kind="audio"
      >
        {children}
      </MediaRoot>
    </playlistContext.Provider>
  )
}
