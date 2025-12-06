import { useEffect, useState } from 'react'
import hljs from 'highlight.js'
import 'highlight.js/styles/github.css'
import { getLanguageFromExtension } from '@/lib/fileUtils'
import { ScrollArea } from '@/components/ui/scroll-area'

interface TextViewerProps {
  file: File
  fileName: string
  zoomLevel: number
}

export function TextViewer({ file, fileName, zoomLevel }: TextViewerProps) {
  const [content, setContent] = useState<string>('')
  const [highlightedContent, setHighlightedContent] = useState<string>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      setContent(text)
      setLoading(false)
    }
    reader.onerror = () => {
      setContent('Error reading file')
      setLoading(false)
    }
    reader.readAsText(file)
  }, [file])

  useEffect(() => {
    if (content) {
      const language = getLanguageFromExtension(fileName)
      try {
        const highlighted = hljs.highlight(content, { language }).value
        setHighlightedContent(highlighted)
      } catch {
        setHighlightedContent(hljs.highlightAuto(content).value)
      }
    }
  }, [content, fileName])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  const fontSize = 14 * (zoomLevel / 100)

  return (
    <ScrollArea className="h-full w-full">
      <div className="p-8">
        <pre className="font-mono" style={{ fontSize: `${fontSize}px` }}>
          <code
            className="hljs"
            dangerouslySetInnerHTML={{ __html: highlightedContent }}
          />
        </pre>
      </div>
    </ScrollArea>
  )
}
