import { useState, useRef, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Play, 
  Pause, 
  Stop, 
  SkipBack, 
  SkipForward,
  SpeakerHigh,
  SpeakerLow,
  SpeakerSlash,
  FolderOpen,
  Sun,
  Moon,
  MusicNotes,
  VideoCamera
} from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'

interface MediaFile {
  id: string
  name: string
  url: string
  type: 'audio' | 'video'
  format: string
  duration?: number
}

function App() {
  const [theme, setTheme] = useKV<'light' | 'dark'>('theme', 'dark')
  const [playlist, setPlaylist] = useState<MediaFile[]>([])
  const [currentIndex, setCurrentIndex] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)
  
  const mediaRef = useRef<HTMLVideoElement | HTMLAudioElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => current === 'dark' ? 'light' : 'dark')
  }

  const formatTime = (seconds: number): string => {
    if (!isFinite(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getFileFormat = (filename: string): string => {
    const ext = filename.split('.').pop()?.toUpperCase() || 'UNKNOWN'
    return ext
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    const supportedAudio = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg', 'audio/mp4', 'audio/m4a']
    const supportedVideo = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime']
    
    const newFiles: MediaFile[] = []
    let unsupportedCount = 0

    Array.from(files).forEach((file) => {
      const isAudio = supportedAudio.some(type => file.type.includes(type.split('/')[1]))
      const isVideo = supportedVideo.some(type => file.type.includes(type.split('/')[1]))
      
      if (isAudio || isVideo) {
        newFiles.push({
          id: `${Date.now()}-${file.name}`,
          name: file.name,
          url: URL.createObjectURL(file),
          type: isVideo ? 'video' : 'audio',
          format: getFileFormat(file.name)
        })
      } else {
        unsupportedCount++
      }
    })

    if (newFiles.length > 0) {
      setPlaylist((current) => [...current, ...newFiles])
      if (playlist.length === 0) {
        setCurrentIndex(0)
      }
      toast.success(`Added ${newFiles.length} file${newFiles.length > 1 ? 's' : ''} to playlist`)
    }

    if (unsupportedCount > 0) {
      toast.error(`${unsupportedCount} unsupported file${unsupportedCount > 1 ? 's' : ''} skipped`)
    }

    if (event.target) {
      event.target.value = ''
    }
  }

  const handlePlay = () => {
    if (mediaRef.current) {
      mediaRef.current.play()
      setIsPlaying(true)
    }
  }

  const handlePause = () => {
    if (mediaRef.current) {
      mediaRef.current.pause()
      setIsPlaying(false)
    }
  }

  const handleStop = () => {
    if (mediaRef.current) {
      mediaRef.current.pause()
      mediaRef.current.currentTime = 0
      setIsPlaying(false)
      setCurrentTime(0)
    }
  }

  const handlePrevious = () => {
    if (playlist.length === 0) return
    const newIndex = currentIndex > 0 ? currentIndex - 1 : playlist.length - 1
    setCurrentIndex(newIndex)
    setIsPlaying(true)
  }

  const handleNext = () => {
    if (playlist.length === 0) return
    const newIndex = currentIndex < playlist.length - 1 ? currentIndex + 1 : 0
    setCurrentIndex(newIndex)
    setIsPlaying(true)
  }

  const handleSeek = (value: number[]) => {
    if (mediaRef.current) {
      mediaRef.current.currentTime = value[0]
      setCurrentTime(value[0])
    }
  }

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0]
    setVolume(newVolume)
    if (mediaRef.current) {
      mediaRef.current.volume = newVolume
    }
    if (newVolume > 0 && isMuted) {
      setIsMuted(false)
    }
  }

  const toggleMute = () => {
    if (mediaRef.current) {
      mediaRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleTimeUpdate = () => {
    if (mediaRef.current) {
      setCurrentTime(mediaRef.current.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (mediaRef.current) {
      setDuration(mediaRef.current.duration)
      if (isPlaying) {
        mediaRef.current.play()
      }
    }
  }

  const handleEnded = () => {
    handleNext()
  }

  const handlePlaylistItemClick = (index: number) => {
    setCurrentIndex(index)
    setIsPlaying(true)
  }

  const currentMedia = playlist[currentIndex]

  const getVolumeIcon = () => {
    if (isMuted || volume === 0) return SpeakerSlash
    if (volume < 0.5) return SpeakerLow
    return SpeakerHigh
  }

  const VolumeIcon = getVolumeIcon()

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-400">
      <div className="container mx-auto p-4 md:p-6 max-w-7xl">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl md:text-3xl font-display font-bold">Media Player</h1>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="transition-transform hover:rotate-180 duration-300"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <div className="bg-black aspect-video flex items-center justify-center relative">
                {currentMedia ? (
                  <>
                    {currentMedia.type === 'video' ? (
                      <video
                        ref={mediaRef as React.RefObject<HTMLVideoElement>}
                        src={currentMedia.url}
                        className="w-full h-full"
                        onTimeUpdate={handleTimeUpdate}
                        onLoadedMetadata={handleLoadedMetadata}
                        onEnded={handleEnded}
                        autoPlay={isPlaying}
                      />
                    ) : (
                      <>
                        <audio
                          ref={mediaRef as React.RefObject<HTMLAudioElement>}
                          src={currentMedia.url}
                          onTimeUpdate={handleTimeUpdate}
                          onLoadedMetadata={handleLoadedMetadata}
                          onEnded={handleEnded}
                          autoPlay={isPlaying}
                        />
                        <div className="flex flex-col items-center gap-4">
                          <MusicNotes className="h-24 w-24 text-white/40" weight="thin" />
                          <p className="text-white/60 text-sm">Audio Playback</p>
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-4 text-white/40">
                    <VideoCamera className="h-24 w-24" weight="thin" />
                    <p className="text-sm">No media loaded</p>
                  </div>
                )}
              </div>

              <div className="p-6 space-y-4">
                {currentMedia && (
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <h2 className="text-lg font-display font-semibold truncate">
                        {currentMedia.name}
                      </h2>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="font-mono text-xs">
                          {currentMedia.format}
                        </Badge>
                        <span className="text-sm text-muted-foreground font-mono">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Slider
                    value={[currentTime]}
                    max={duration || 100}
                    step={0.1}
                    onValueChange={handleSeek}
                    disabled={!currentMedia}
                    className="w-full"
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handlePrevious}
                      disabled={playlist.length === 0}
                    >
                      <SkipBack className="h-5 w-5" weight="fill" />
                    </Button>

                    <AnimatePresence mode="wait">
                      {isPlaying ? (
                        <motion.div
                          key="pause"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Button
                            size="icon"
                            className="h-12 w-12"
                            onClick={handlePause}
                            disabled={!currentMedia}
                          >
                            <Pause className="h-6 w-6" weight="fill" />
                          </Button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="play"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Button
                            size="icon"
                            className="h-12 w-12"
                            onClick={handlePlay}
                            disabled={!currentMedia}
                          >
                            <Play className="h-6 w-6" weight="fill" />
                          </Button>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleStop}
                      disabled={!currentMedia}
                    >
                      <Stop className="h-5 w-5" weight="fill" />
                    </Button>

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleNext}
                      disabled={playlist.length === 0}
                    >
                      <SkipForward className="h-5 w-5" weight="fill" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={toggleMute}
                      disabled={!currentMedia}
                    >
                      <VolumeIcon className="h-5 w-5" weight="fill" />
                    </Button>
                    <Slider
                      value={[isMuted ? 0 : volume]}
                      max={1}
                      step={0.01}
                      onValueChange={handleVolumeChange}
                      disabled={!currentMedia}
                      className="w-24"
                    />
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="h-full flex flex-col">
              <div className="p-4 flex items-center justify-between border-b border-border">
                <h3 className="font-display font-semibold">Playlist</h3>
                <Button
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <FolderOpen className="h-4 w-4 mr-2" />
                  Open Files
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="audio/*,video/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>

              <ScrollArea className="flex-1">
                {playlist.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    <MusicNotes className="h-16 w-16 mx-auto mb-4 opacity-40" weight="thin" />
                    <p className="text-sm">No files in playlist</p>
                    <p className="text-xs mt-2">
                      Supported: MP4, MP3, WebM, WAV, OGG
                    </p>
                  </div>
                ) : (
                  <div className="p-2 space-y-1">
                    {playlist.map((media, index) => (
                      <motion.button
                        key={media.id}
                        onClick={() => handlePlaylistItemClick(index)}
                        className={`w-full text-left p-3 rounded-md transition-colors ${
                          index === currentIndex
                            ? 'bg-primary/10 border border-primary'
                            : 'hover:bg-muted'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-1">
                            {media.type === 'video' ? (
                              <VideoCamera className="h-5 w-5 text-muted-foreground" />
                            ) : (
                              <MusicNotes className="h-5 w-5 text-muted-foreground" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-sm truncate ${
                                index === currentIndex ? 'font-semibold text-primary' : ''
                              }`}
                            >
                              {media.name}
                            </p>
                            <Badge variant="outline" className="mt-1 text-xs font-mono">
                              {media.format}
                            </Badge>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
