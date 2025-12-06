import { useEffect, useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'

interface ImageViewerProps {
  file: File
  zoomLevel: number
}

export function ImageViewer({ file, zoomLevel }: ImageViewerProps) {
  const [imageUrl, setImageUrl] = useState<string>('')

  useEffect(() => {
    const url = URL.createObjectURL(file)
    setImageUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  return (
    <ScrollArea className="h-full w-full">
      <div className="flex items-center justify-center p-8 min-h-full">
        <img
          src={imageUrl}
          alt={file.name}
          style={{ 
            width: `${zoomLevel}%`,
            height: 'auto',
            maxWidth: 'none'
          }}
          className="select-none"
        />
      </div>
    </ScrollArea>
  )
}
