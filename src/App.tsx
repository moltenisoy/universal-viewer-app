import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { MediaFile, ImageFile, DocumentFile } from '@/lib/types'
import { PlayerControls } from '@/components/PlayerControls'
import { Playlist } from '@/components/Playlist'
import { FileDropZone } from '@/components/FileDropZone'
import { ImageTabs } from '@/components/ImageTabs'
import { DocumentTabs } from '@/components/DocumentTabs'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Moon, Sun } from '@phosphor-icons/react'
import { useMediaPlayer } from '@/hooks/use-media-player'
import { toast } from 'sonner'
import { Toaster } from '@/components/ui/sonner'
import { processTextFile } from '@/lib/document-processor'

function App() {
  const [theme, setTheme] = useKV<'light' | 'dark'>('theme', 'dark')
  const [playlist, setPlaylist] = useState<MediaFile[]>([])
  const [imageCollection, setImageCollection] = useState<ImageFile[]>([])
  const [documentCollection, setDocumentCollection] = useState<DocumentFile[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [activeView, setActiveView] = useState<'media' | 'images' | 'documents'>('media')
  const currentMedia = playlist[currentIndex] || null

  const {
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
  } = useMediaPlayer()

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
  }, [theme])

  const addFiles = async (files: File[]) => {
    const imageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/svg+xml', 'image/webp']
    const mediaTypes = [
      'video/mp4',
      'video/webm',
      'video/ogg',
      'audio/mpeg',
      'audio/mp3',
      'audio/wav',
      'audio/ogg',
      'audio/webm',
    ]
    const textTypes = ['text/plain', 'text/xml', 'application/json', 'text/log', 'application/xml']
    const documentTypes = {
      'application/pdf': 'pdf' as const,
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx' as const,
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx' as const,
      'application/msword': 'doc' as const,
    }

    const newImages: ImageFile[] = []
    const newMedia: MediaFile[] = []
    const newDocuments: DocumentFile[] = []

    for (const file of files) {
      if (imageTypes.some(type => file.type === type || file.type.includes(type.split('/')[1]))) {
        const imageFile: ImageFile = {
          id: `${Date.now()}-${Math.random()}`,
          name: file.name,
          url: URL.createObjectURL(file),
          file,
          loaded: false,
        }
        newImages.push(imageFile)
      } else if (mediaTypes.some(type => file.type.includes(type.split('/')[1]))) {
        const mediaFile: MediaFile = {
          id: `${Date.now()}-${Math.random()}`,
          name: file.name,
          type: file.type.startsWith('video/') ? 'video' : 'audio',
          url: URL.createObjectURL(file),
          file,
        }
        newMedia.push(mediaFile)
      } else if (textTypes.some(type => file.type === type) || 
                 file.name.match(/\.(txt|xml|json|log|js|ts|tsx|jsx|css|html|py|java|cpp|c|cs|php|rb|go|rs|sql|sh|yml|yaml|md)$/i)) {
        try {
          const content = await processTextFile(file)
          const documentFile: DocumentFile = {
            id: `${Date.now()}-${Math.random()}`,
            name: file.name,
            type: 'text',
            url: URL.createObjectURL(file),
            file,
            content,
            loaded: true,
          }
          newDocuments.push(documentFile)
        } catch (error) {
          toast.error(`Failed to load text file: ${file.name}`)
        }
      } else if (file.type in documentTypes) {
        const docType = documentTypes[file.type as keyof typeof documentTypes]
        const documentFile: DocumentFile = {
          id: `${Date.now()}-${Math.random()}`,
          name: file.name,
          type: docType,
          url: URL.createObjectURL(file),
          file,
          loaded: false,
        }
        newDocuments.push(documentFile)
      } else {
        toast.error(`Unsupported format: ${file.name}`)
      }
    }

    if (newImages.length > 0) {
      setImageCollection(prev => [...prev, ...newImages])
      toast.success(`Added ${newImages.length} image(s)`)
      setActiveView('images')
    }

    if (newMedia.length > 0) {
      setPlaylist(prev => [...prev, ...newMedia])
      toast.success(`Added ${newMedia.length} media file(s)`)
      
      if (playlist.length === 0) {
        setCurrentIndex(0)
        if (newImages.length === 0 && newDocuments.length === 0) {
          setActiveView('media')
        }
      }
    }

    if (newDocuments.length > 0) {
      setDocumentCollection(prev => [...prev, ...newDocuments])
      toast.success(`Added ${newDocuments.length} document(s)`)
      setActiveView('documents')
    }
  }

  const handleNext = () => {
    if (playlist.length === 0) return
    const nextIndex = (currentIndex + 1) % playlist.length
    setCurrentIndex(nextIndex)
    setTimeout(() => play(), 100)
  }

  const handlePrevious = () => {
    if (playlist.length === 0) return
    const prevIndex = currentIndex === 0 ? playlist.length - 1 : currentIndex - 1
    setCurrentIndex(prevIndex)
    setTimeout(() => play(), 100)
  }

  const handleMediaEnded = () => {
    if (currentIndex < playlist.length - 1) {
      handleNext()
    } else {
      stop()
      setCurrentIndex(0)
    }
  }

  const handleSelectTrack = (index: number) => {
    setCurrentIndex(index)
    setTimeout(() => play(), 100)
  }

  const handleRemoveTrack = (index: number) => {
    setPlaylist(prev => {
      const newPlaylist = prev.filter((_, i) => i !== index)
      
      if (index === currentIndex) {
        if (newPlaylist.length === 0) {
          stop()
        } else if (currentIndex >= newPlaylist.length) {
          setCurrentIndex(Math.max(0, newPlaylist.length - 1))
        }
      } else if (index < currentIndex) {
        setCurrentIndex(prev => prev - 1)
      }
      
      return newPlaylist
    })
    
    toast.success('Removed from playlist')
  }

  const handleRemoveImage = (index: number) => {
    setImageCollection(prev => prev.filter((_, i) => i !== index))
  }

  const handleRemoveDocument = (index: number) => {
    setDocumentCollection(prev => prev.filter((_, i) => i !== index))
    toast.success('Document removed')
  }

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light')
  }

  useEffect(() => {
    if (currentMedia && mediaRef.current) {
      mediaRef.current.src = currentMedia.url
      mediaRef.current.load()
      if (playbackState === 'playing') {
        setTimeout(() => mediaRef.current?.play(), 100)
      }
    }
  }, [currentMedia])

  useEffect(() => {
    const media = mediaRef.current
    if (!media) return

    const handleEnded = () => {
      handleMediaEnded()
    }

    media.addEventListener('ended', handleEnded)
    return () => media.removeEventListener('ended', handleEnded)
  }, [currentIndex, playlist.length])

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Toaster />
      
      <div className="container mx-auto p-4 lg:p-8 max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Multimedia Viewer</h1>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="hover:scale-105 transition-transform"
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>
        </div>

        <Tabs value={activeView} onValueChange={(val) => setActiveView(val as 'media' | 'images' | 'documents')} className="w-full">
          <TabsList className="grid w-full max-w-2xl grid-cols-3 mb-6">
            <TabsTrigger value="media">Media Player</TabsTrigger>
            <TabsTrigger value="images">Image Viewer</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="media" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card className="w-full overflow-hidden bg-black">
                  {!currentMedia ? (
                    <div className="aspect-video flex items-center justify-center bg-secondary/50">
                      <p className="text-muted-foreground text-lg">No media loaded</p>
                    </div>
                  ) : currentMedia.type === 'video' ? (
                    <video
                      ref={mediaRef as React.RefObject<HTMLVideoElement>}
                      className="w-full h-full"
                      controls={false}
                    />
                  ) : (
                    <div className="aspect-video flex flex-col items-center justify-center bg-gradient-to-br from-secondary via-card to-secondary/50 relative overflow-hidden">
                      <audio
                        ref={mediaRef as React.RefObject<HTMLAudioElement>}
                        className="hidden"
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

                <PlayerControls
                  playbackState={playbackState}
                  currentTime={currentTime}
                  duration={duration}
                  volume={volume}
                  isMuted={isMuted}
                  onPlay={play}
                  onPause={pause}
                  onStop={stop}
                  onPrevious={handlePrevious}
                  onNext={handleNext}
                  onSeek={seek}
                  onVolumeChange={changeVolume}
                  onToggleMute={toggleMute}
                  hasMedia={!!currentMedia}
                  canGoPrevious={playlist.length > 0}
                  canGoNext={playlist.length > 0}
                />

                {playlist.length === 0 && (
                  <FileDropZone onFilesAdded={addFiles} />
                )}
              </div>

              <div className="lg:col-span-1 space-y-6">
                <Playlist
                  files={playlist}
                  currentIndex={currentIndex}
                  onSelect={handleSelectTrack}
                  onRemove={handleRemoveTrack}
                />

                {playlist.length > 0 && (
                  <FileDropZone onFilesAdded={addFiles} />
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="images" className="mt-0">
            <div className="h-[calc(100vh-240px)] min-h-[500px]">
              {imageCollection.length === 0 ? (
                <FileDropZone onFilesAdded={addFiles} />
              ) : (
                <ImageTabs
                  images={imageCollection}
                  onRemoveImage={handleRemoveImage}
                />
              )}
            </div>
          </TabsContent>

          <TabsContent value="documents" className="mt-0">
            <div className="h-[calc(100vh-240px)] min-h-[500px]">
              {documentCollection.length === 0 ? (
                <FileDropZone onFilesAdded={addFiles} />
              ) : (
                <DocumentTabs
                  documents={documentCollection}
                  onRemoveDocument={handleRemoveDocument}
                />
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default App