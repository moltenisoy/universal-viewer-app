import { useEffect, useState, useCallback } from 'react'
import { ImageFile } from '@/lib/types'
import { useImageViewer } from '@/hooks/use-image-viewer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  MagnifyingGlassPlus,
  MagnifyingGlassMinus,
  ArrowsOut,
  CaretLeft,
  CaretRight,
  Trash,
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { preloadAdjacentImages } from '@/lib/image-preloader'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

interface ImageViewerProps {
  images: ImageFile[]
  currentIndex: number
  onNavigate: (index: number) => void
  onRemove: (index: number) => void
}

export function ImageViewer({ images, currentIndex, onNavigate, onRemove }: ImageViewerProps) {
  const { state, containerRef, resetView, fitToScreen, zoomIn, zoomOut, handleMouseDown } = useImageViewer()
  const [imageLoaded, setImageLoaded] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  
  const currentImage = images[currentIndex]

  useEffect(() => {
    if (currentImage) {
      setImageLoaded(false)
      resetView()
      
      preloadAdjacentImages(images, currentIndex, 2)
    }
  }, [currentImage, currentIndex, images, resetView])

  const handleImageLoad = useCallback(() => {
    setImageLoaded(true)
  }, [])

  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      onNavigate(currentIndex - 1)
    }
  }, [currentIndex, onNavigate])

  const handleNext = useCallback(() => {
    if (currentIndex < images.length - 1) {
      onNavigate(currentIndex + 1)
    }
  }, [currentIndex, images.length, onNavigate])

  const handleRemove = useCallback(() => {
    setShowDeleteDialog(true)
  }, [])

  const confirmRemove = useCallback(() => {
    onRemove(currentIndex)
    setShowDeleteDialog(false)
    toast.success('Image removed from collection')
  }, [currentIndex, onRemove])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrevious()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      } else if (e.key === 'Escape') {
        resetView()
      } else if (e.key === '+' || e.key === '=') {
        zoomIn()
      } else if (e.key === '-') {
        zoomOut()
      } else if (e.key === '0') {
        fitToScreen()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handlePrevious, handleNext, resetView, zoomIn, zoomOut, fitToScreen])

  if (!currentImage) {
    return (
      <div className="flex items-center justify-center h-full bg-secondary/30 rounded-lg">
        <p className="text-muted-foreground text-lg">No image selected</p>
      </div>
    )
  }

  const cursor = state.isDragging ? 'grabbing' : state.scale > 1 ? 'grab' : 'default'

  return (
    <>
      <Card className="flex flex-col h-full bg-black overflow-hidden">
        <div className="flex items-center justify-between p-3 bg-card/50 border-b border-border">
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="font-mono text-xs">
              {currentIndex + 1} / {images.length}
            </Badge>
            <span className="text-sm font-medium truncate max-w-md">{currentImage.name}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="h-8 w-8"
            >
              <CaretLeft className="h-4 w-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={handleNext}
              disabled={currentIndex >= images.length - 1}
              className="h-8 w-8"
            >
              <CaretRight className="h-4 w-4" />
            </Button>
            
            <div className="w-px h-6 bg-border mx-1" />
            
            <Button
              variant="ghost"
              size="icon"
              onClick={zoomOut}
              disabled={state.scale <= 0.1}
              className="h-8 w-8"
            >
              <MagnifyingGlassMinus className="h-4 w-4" />
            </Button>
            
            <Badge variant="outline" className="font-mono text-xs px-2 min-w-[60px] text-center">
              {Math.round(state.scale * 100)}%
            </Badge>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={zoomIn}
              disabled={state.scale >= 5}
              className="h-8 w-8"
            >
              <MagnifyingGlassPlus className="h-4 w-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={fitToScreen}
              className="h-8 w-8"
            >
              <ArrowsOut className="h-4 w-4" />
            </Button>
            
            <div className="w-px h-6 bg-border mx-1" />
            
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRemove}
              className="h-8 w-8 hover:text-destructive"
            >
              <Trash className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div
          ref={containerRef}
          className="flex-1 overflow-hidden relative bg-black"
          style={{ cursor }}
        >
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
            </div>
          )}
          
          <div
            className="absolute inset-0 flex items-center justify-center"
            onMouseDown={handleMouseDown}
            style={{
              transform: `translate(${state.translateX}px, ${state.translateY}px) scale(${state.scale})`,
              transformOrigin: '0 0',
              transition: state.isDragging ? 'none' : 'transform 0.1s ease-out',
            }}
          >
            <img
              src={currentImage.url}
              alt={currentImage.name}
              onLoad={handleImageLoad}
              className="max-w-full max-h-full object-contain select-none"
              draggable={false}
              style={{ 
                opacity: imageLoaded ? 1 : 0,
                transition: 'opacity 0.2s ease-in',
              }}
            />
          </div>
        </div>
      </Card>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove Image</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove "{currentImage.name}" from the collection? This will close this tab.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmRemove} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
