import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Copy, Check } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { processDocxFile, processXlsxFile } from '@/lib/document-processor'

interface OfficeViewerProps {
  file: File
  type: 'docx' | 'xlsx' | 'doc'
  scale: number
}

export function OfficeViewer({ file, type, scale }: OfficeViewerProps) {
  const [content, setContent] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const loadDocument = async () => {
      try {
        setLoading(true)
        let html = ''
        
        if (type === 'docx' || type === 'doc') {
          html = await processDocxFile(file)
        } else if (type === 'xlsx') {
          html = await processXlsxFile(file)
        }
        
        setContent(html)
        setLoading(false)
      } catch (error) {
        console.error('Error loading document:', error)
        toast.error(`Failed to load ${type.toUpperCase()} file`)
        setLoading(false)
      }
    }

    loadDocument()
  }, [file, type])

  const handleCopyText = async () => {
    try {
      const tempDiv = document.createElement('div')
      tempDiv.innerHTML = content
      const text = tempDiv.textContent || tempDiv.innerText || ''
      await navigator.clipboard.writeText(text)
      setCopied(true)
      toast.success('Content copied to clipboard')
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast.error('Failed to copy content')
    }
  }

  const handleTextSelection = () => {
    const selection = window.getSelection()
    if (selection && selection.toString()) {
      console.log('Selected text:', selection.toString())
    }
  }

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading document...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card">
        <div className="flex items-center gap-3">
          <span className="text-sm font-mono text-muted-foreground">{file.name}</span>
          <span className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground font-mono uppercase">
            {type}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopyText}
          className="gap-2"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              <span className="text-sm">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span className="text-sm">Copy Text</span>
            </>
          )}
        </Button>
      </div>

      <Card 
        className="flex-1 overflow-auto bg-white border-0 rounded-none"
        onMouseUp={handleTextSelection}
      >
        <div 
          className="p-8"
          style={{ 
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            width: `${100 / scale}%`,
            height: `${100 / scale}%`
          }}
        >
          <div 
            className="office-document select-text"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      </Card>
    </div>
  )
}
