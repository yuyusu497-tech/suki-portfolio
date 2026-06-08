'use client'

import { createElement, useEffect, useRef, useState } from 'react'
import type { HyperframesPlayer } from '@hyperframes/player'

type HyperframesPreviewProps = {
  src: string
}

export default function HyperframesPreview({ src }: HyperframesPreviewProps) {
  const playerRef = useRef<HyperframesPlayer | null>(null)
  const [duration, setDuration] = useState('loading')
  const [isRegistered, setIsRegistered] = useState(false)

  useEffect(() => {
    let isMounted = true

    import('@hyperframes/player')
      .then(() => {
        if (isMounted) setIsRegistered(true)
      })
      .catch(() => {
        if (isMounted) setDuration('error')
      })

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    const player = playerRef.current
    if (!player || !isRegistered) return

    const handleReady = (event: Event) => {
      const detail = (event as CustomEvent<{ duration?: number }>).detail
      setDuration(detail?.duration ? `${detail.duration.toFixed(1)}s` : 'ready')
    }

    const handleError = () => setDuration('error')

    player.addEventListener('ready', handleReady)
    player.addEventListener('error', handleError)

    return () => {
      player.removeEventListener('ready', handleReady)
      player.removeEventListener('error', handleError)
    }
  }, [isRegistered])

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#AE27DE]/32 bg-[#08050E] shadow-[0_34px_120px_rgba(174,39,222,0.16)]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 text-sm text-white/48">
        <span>Player</span>
        <span>{duration}</span>
      </div>
      <div className="aspect-video bg-[#050308]">
        {isRegistered ? (
          createElement('hyperframes-player', {
            ref: playerRef,
            src,
            controls: true,
            loop: true,
            muted: true,
            style: {
              width: '100%',
              height: '100%',
              display: 'block',
            },
          })
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-white/36">Loading player</div>
        )}
      </div>
    </div>
  )
}
