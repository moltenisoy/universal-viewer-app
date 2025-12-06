import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Upload } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface FileDropZoneProps {
  onFilesAdded: (files: File[]) => void
}

export function FileDropZone({ onFilesAdded }: FileDropZoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = Array.from(e.dataTransfer.files)
    const mediaFiles = files.filter(file => 
      file.type.startsWith('audio/') || file.type.startsWith('video/')
    )

    if (mediaFiles.length > 0) {
      onFilesAdded(mediaFiles)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length > 0) {
      onFilesAdded(files)
    }
  }

  return (
    <div
      className={cn(
        'border-2 border-dashed rounded-lg p-8 transition-all text-center',
        isDragging 
          ? 'border-primary bg-primary/10 scale-[1.02]' 
          : 'border-border hover:border-primary/50 hover:bg-secondary/30'
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="audio/*,video/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <div className="flex flex-col items-center gap-4">
        <div className={cn(
          'w-16 h-16 rounded-full flex items-center justify-center transition-colors',
          isDragging ? 'bg-primary/20' : 'bg-secondary'
        )}>
          <Upload className="h-8 w-8" />
        </div>
        
        <div>
          <p className="text-lg font-semibold mb-1">
            {isDragging ? 'Drop files here' : 'Add media files'}
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Drag and drop or click to browse
          </p>
          
          <Button 
            onClick={() => fileInputRef.current?.click()}
            variant="outline"
          >
            Browse Files
          </Button>
        </div>
        
        <p className="text-xs text-muted-foreground">
          Supports: MP4, WebM, MP3, WAV, OGG
        </p>
      </div>
    </div>
  )
}
