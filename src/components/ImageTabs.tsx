import { useState, useCallback } from 'react'
import { ImageFile } from '@/lib/types'
import { ImageViewer } from './ImageViewer'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { X, Image as ImageIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface ImageTab {
  id: string
  imageId: string
  currentIndex: number
}

interface ImageTabsProps {
  images: ImageFile[]
  onRemoveImage: (index: number) => void
}

export function ImageTabs({ images, onRemoveImage }: ImageTabsProps) {
  const [tabs, setTabs] = useState<ImageTab[]>([])
  const [activeTabId, setActiveTabId] = useState<string | null>(null)

  const createTab = useCallback((imageIndex: number) => {
    const newTab: ImageTab = {
      id: `tab-${Date.now()}-${Math.random()}`,
      imageId: images[imageIndex].id,
      currentIndex: imageIndex,
    }
    
    setTabs(prev => [...prev, newTab])
    setActiveTabId(newTab.id)
  }, [images])

  const closeTab = useCallback((tabId: string, e?: React.MouseEvent) => {
    e?.stopPropagation()
    
    setTabs(prev => {
      const newTabs = prev.filter(tab => tab.id !== tabId)
      
      if (activeTabId === tabId) {
        if (newTabs.length > 0) {
          const closedIndex = prev.findIndex(t => t.id === tabId)
          const nextTab = newTabs[Math.min(closedIndex, newTabs.length - 1)]
          setActiveTabId(nextTab.id)
        } else {
          setActiveTabId(null)
        }
      }
      
      return newTabs
    })
  }, [activeTabId])

  const updateTabIndex = useCallback((tabId: string, newIndex: number) => {
    setTabs(prev => prev.map(tab => 
      tab.id === tabId ? { ...tab, currentIndex: newIndex } : tab
    ))
  }, [])

  const handleNavigate = useCallback((newIndex: number) => {
    if (!activeTabId) return
    updateTabIndex(activeTabId, newIndex)
  }, [activeTabId, updateTabIndex])

  const handleRemoveImage = useCallback((index: number) => {
    if (!activeTabId) return
    
    const activeTab = tabs.find(t => t.id === activeTabId)
    if (!activeTab) return
    
    closeTab(activeTabId)
    onRemoveImage(index)
  }, [activeTabId, tabs, closeTab, onRemoveImage])

  const handleOpenImage = useCallback((index: number) => {
    const existingTab = tabs.find(tab => tab.imageId === images[index].id)
    
    if (existingTab) {
      setActiveTabId(existingTab.id)
    } else {
      createTab(index)
    }
  }, [tabs, images, createTab])

  const activeTab = tabs.find(t => t.id === activeTabId)

  if (images.length === 0) {
    return (
      <div className="flex items-center justify-center h-full bg-secondary/30 rounded-lg">
        <div className="text-center">
          <ImageIcon className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground text-lg">No images loaded</p>
          <p className="text-muted-foreground text-sm mt-2">Drop image files to get started</p>
        </div>
      </div>
    )
  }

  if (tabs.length === 0) {
    return (
      <div className="flex flex-col h-full">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => handleOpenImage(index)}
              className="group relative aspect-square rounded-lg overflow-hidden bg-secondary hover:ring-2 hover:ring-primary transition-all"
            >
              <img
                src={image.url}
                alt={image.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium text-sm px-2 text-center">
                  {image.name}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="border-b border-border">
        <div className="flex items-center gap-1 p-2 min-h-[48px]">
          {tabs.map(tab => {
            const image = images.find(img => img.id === tab.imageId)
            if (!image) return null
            
            const isActive = tab.id === activeTabId
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-md transition-colors group min-w-[120px] max-w-[200px]',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary hover:bg-secondary/80'
                )}
              >
                <ImageIcon className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm truncate flex-1 text-left">
                  {image.name}
                </span>
                <button
                  onClick={(e) => closeTab(tab.id, e)}
                  className={cn(
                    'opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-black/20',
                    isActive && 'hover:bg-white/20'
                  )}
                >
                  <X className="h-3 w-3" />
                </button>
              </button>
            )
          })}
        </div>
      </ScrollArea>

      <div className="flex-1 p-4">
        {activeTab && (
          <ImageViewer
            images={images}
            currentIndex={activeTab.currentIndex}
            onNavigate={handleNavigate}
            onRemove={handleRemoveImage}
          />
        )}
      </div>
    </div>
  )
}
