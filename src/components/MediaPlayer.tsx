import { MediaFile } from '@/lib/types'
import { Card } from '@/components/ui/card'

interface MediaPlayerProps {
  currentMedia: MediaFile | null
  onEnded: () => void
}

export function MediaPlayer({ currentMedia, onEnded }: MediaPlayerProps) {
  if (!currentMedia) {
    return (
      <Card className="w-full aspect-video flex items-center justify-center bg-secondary/50">
        <p className="text-muted-foreground text-lg">No media loaded</p>
      </Card>
    )
  }

  return (
    <Card className="w-full overflow-hidden bg-black">
      {currentMedia.type === 'video' ? (
        <video
          key={currentMedia.id}
          className="w-full h-full"
          controls={false}
          src={currentMedia.url}
          onEnded={onEnded}
        />
      ) : (
        <div className="aspect-video flex flex-col items-center justify-center bg-gradient-to-br from-secondary via-card to-secondary/50 relative overflow-hidden">
          <audio
            key={currentMedia.id}
            className="hidden"
            src={currentMedia.url}
            onEnded={onEnded}
          />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,currentColor_10px,currentColor_20px)]" />
          </div>
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-primary/40 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-primary animate-pulse" />
              </div>
            </div>
            <h3 className="text-2xl font-semibold mb-2 truncate max-w-md">
              {currentMedia.name}
            </h3>
            <p className="text-muted-foreground">Audio Playback</p>
          </div>
        </div>
      )}
    </Card>
  )
}

