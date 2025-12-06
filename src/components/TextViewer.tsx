import { useEffect, useRef, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Copy, Check } from '@phosphor-icons/react'
import { toast } from 'sonner'
import hljs from 'highlight.js'
import 'highlight.js/styles/github-dark.css'

interface TextViewerProps {
  content: string
  filename: string
  language: string
  scale: number
}

export function TextViewer({ content, filename, language, scale }: TextViewerProps) {
  const codeRef = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (codeRef.current) {
      codeRef.current.removeAttribute('data-highlighted')
      hljs.highlightElement(codeRef.current)
    }
  }, [content, language])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content)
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

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card">
        <div className="flex items-center gap-3">
          <span className="text-sm font-mono text-muted-foreground">{filename}</span>
          <span className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground font-mono">
            {language}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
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
              <span className="text-sm">Copy</span>
            </>
          )}
        </Button>
      </div>
      
      <Card className="flex-1 overflow-auto bg-[#0d1117] border-0 rounded-none">
        <pre 
          className="h-full p-6 m-0"
          style={{ 
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            width: `${100 / scale}%`,
            height: `${100 / scale}%`
          }}
        >
          <code
            ref={codeRef}
            className={`language-${language} text-sm leading-relaxed select-text`}
            onMouseUp={handleTextSelection}
          >
            {content}
          </code>
        </pre>
      </Card>
    </div>
  )
}
