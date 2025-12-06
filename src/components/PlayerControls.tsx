import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import {
  Play,
  Pause,
  Stop,
  SkipBack,
  SkipForward,
  SpeakerHigh,
  SpeakerLow,
  SpeakerSlash,
} from '@phosphor-icons/react'
import { PlaybackState } from '@/lib/types'
import { formatTime } from '@/lib/utils'

interface PlayerControlsProps {
  playbackState: PlaybackState
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  onPlay: () => void
  onPause: () => void
  onStop: () => void
  onPrevious: () => void
  onNext: () => void
  onSeek: (time: number) => void
  onVolumeChange: (volume: number) => void
  onToggleMute: () => void
  hasMedia: boolean
  canGoPrevious: boolean
  canGoNext: boolean
}

export function PlayerControls({
  playbackState,
  currentTime,
  duration,
  volume,
  isMuted,
  onPlay,
  onPause,
  onStop,
  onPrevious,
  onNext,
  onSeek,
  onVolumeChange,
  onToggleMute,
  hasMedia,
  canGoPrevious,
  canGoNext,
}: PlayerControlsProps) {
  const getVolumeIcon = () => {
    if (isMuted || volume === 0) return SpeakerSlash
    if (volume < 0.5) return SpeakerLow
    return SpeakerHigh
  }

  const VolumeIcon = getVolumeIcon()

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Slider
          value={[currentTime]}
          min={0}
          max={duration || 100}
          step={0.1}
          onValueChange={([value]) => onSeek(value)}
          disabled={!hasMedia}
          className="w-full"
        />
        <div className="flex justify-between text-xs font-mono text-muted-foreground">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={onPrevious}
            disabled={!canGoPrevious}
            className="hover:scale-105 transition-transform"
          >
            <SkipBack className="h-5 w-5" />
          </Button>

          {playbackState === 'playing' ? (
            <Button
              size="icon"
              onClick={onPause}
              disabled={!hasMedia}
              className="h-12 w-12 hover:scale-105 transition-transform"
            >
              <Pause className="h-6 w-6" />
            </Button>
          ) : (
            <Button
              size="icon"
              onClick={onPlay}
              disabled={!hasMedia}
              className="h-12 w-12 hover:scale-105 transition-transform"
            >
              <Play className="h-6 w-6" />
            </Button>
          )}

          <Button
            variant="outline"
            size="icon"
            onClick={onStop}
            disabled={!hasMedia || playbackState === 'stopped'}
            className="hover:scale-105 transition-transform"
          >
            <Stop className="h-5 w-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={onNext}
            disabled={!canGoNext}
            className="hover:scale-105 transition-transform"
          >
            <SkipForward className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex items-center gap-3 min-w-[140px]">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleMute}
            className="hover:scale-105 transition-transform"
          >
            <VolumeIcon className="h-5 w-5" />
          </Button>
          <Slider
            value={[isMuted ? 0 : volume]}
            min={0}
            max={1}
            step={0.01}
            onValueChange={([value]) => onVolumeChange(value)}
            className="w-24"
          />
        </div>
      </div>
    </div>
  )
}
