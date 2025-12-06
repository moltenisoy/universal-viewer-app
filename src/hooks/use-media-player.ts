import { useRef, useState, useEffect } from 'react'
import { PlaybackState } from '@/lib/types'

export function useMediaPlayer() {
  const mediaRef = useRef<HTMLVideoElement | HTMLAudioElement>(null)
  const [playbackState, setPlaybackState] = useState<PlaybackState>('stopped')
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    const media = mediaRef.current
    if (!media) return

    const updateTime = () => setCurrentTime(media.currentTime)
    const updateDuration = () => setDuration(media.duration)
    const handleEnded = () => setPlaybackState('stopped')

    media.addEventListener('timeupdate', updateTime)
    media.addEventListener('loadedmetadata', updateDuration)
    media.addEventListener('ended', handleEnded)

    return () => {
      media.removeEventListener('timeupdate', updateTime)
      media.removeEventListener('loadedmetadata', updateDuration)
      media.removeEventListener('ended', handleEnded)
    }
  }, [])

  const play = () => {
    if (mediaRef.current) {
      mediaRef.current.play()
      setPlaybackState('playing')
    }
  }

  const pause = () => {
    if (mediaRef.current) {
      mediaRef.current.pause()
      setPlaybackState('paused')
    }
  }

  const stop = () => {
    if (mediaRef.current) {
      mediaRef.current.pause()
      mediaRef.current.currentTime = 0
      setPlaybackState('stopped')
      setCurrentTime(0)
    }
  }

  const seek = (time: number) => {
    if (mediaRef.current) {
      mediaRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  const changeVolume = (newVolume: number) => {
    if (mediaRef.current) {
      mediaRef.current.volume = newVolume
      setVolume(newVolume)
      if (newVolume === 0) {
        setIsMuted(true)
      } else if (isMuted) {
        setIsMuted(false)
      }
    }
  }

  const toggleMute = () => {
    if (mediaRef.current) {
      const newMutedState = !isMuted
      mediaRef.current.muted = newMutedState
      setIsMuted(newMutedState)
    }
  }

  return {
    mediaRef,
    playbackState,
    currentTime,
    duration,
    volume,
    isMuted,
    play,
    pause,
    stop,
    seek,
    changeVolume,
    toggleMute,
  }
}
