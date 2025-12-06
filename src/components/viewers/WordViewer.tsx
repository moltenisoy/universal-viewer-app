import { useEffect, useState } from 'react'
import mammoth from 'mammoth'
import { ScrollArea } from '@/components/ui/scroll-area'

interface WordViewerProps {
  file: File
  zoomLevel: number
}

export function WordViewer({ file, zoomLevel }: WordViewerProps) {
  const [html, setHtml] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    const loadDocument = async () => {
      try {
        const arrayBuffer = await file.arrayBuffer()
        const result = await mammoth.convertToHtml({ arrayBuffer })
        setHtml(result.value)
        setLoading(false)
      } catch (err) {
        setError('Failed to load Word document')
        setLoading(false)
      }
    }
    loadDocument()
  }, [file])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-muted-foreground">Loading document...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-destructive">{error}</div>
      </div>
    )
  }

  const fontSize = 16 * (zoomLevel / 100)

  return (
    <ScrollArea className="h-full w-full">
      <div
        className="p-8 max-w-4xl mx-auto bg-white shadow-sm"
        style={{ fontSize: `${fontSize}px` }}
      >
        <div
          className="prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </ScrollArea>
  )
}
