import { MediaFile } from '@/lib/types'
import { Card } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { MusicNote, Video, X } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface PlaylistProps {
  files: MediaFile[]
  currentIndex: number
  onSelect: (index: number) => void
  onRemove: (index: number) => void
}

export function Playlist({ files, currentIndex, onSelect, onRemove }: PlaylistProps) {
  if (files.length === 0) {
    return (
      <Card className="h-full p-6 flex items-center justify-center">
        <p className="text-muted-foreground text-center">
          No files in playlist<br />
          <span className="text-sm">Add files to get started</span>
        </p>
      </Card>
    )
  }

  return (
    <Card className="h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold">Playlist ({files.length})</h3>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-2">
          {files.map((file, index) => (
            <div
              key={file.id}
              className={cn(
                'group flex items-center gap-3 p-3 rounded-md cursor-pointer transition-all',
                'hover:bg-secondary/50',
                index === currentIndex && 'bg-primary/10 border border-primary/30'
              )}
              onClick={() => onSelect(index)}
            >
              <div className={cn(
                'flex-shrink-0 w-10 h-10 rounded-md flex items-center justify-center',
                index === currentIndex ? 'bg-primary/20' : 'bg-secondary'
              )}>
                {file.type === 'video' ? (
                  <Video className="h-5 w-5" />
                ) : (
                  <MusicNote className="h-5 w-5" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn(
                  'text-sm font-medium truncate',
                  index === currentIndex && 'text-primary'
                )}>
                  {file.name}
                </p>
                <p className="text-xs text-muted-foreground capitalize">
                  {file.type}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation()
                  onRemove(index)
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  )
}
