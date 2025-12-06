import { useEffect, useState, useRef } from 'react'
import * as pdfjsLib from 'pdfjs-dist'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`

interface PDFViewerProps {
  file: File
  zoomLevel: number
}

export function PDFViewer({ file, zoomLevel }: PDFViewerProps) {
  const [pdf, setPdf] = useState<any>(null)
  const [pageNum, setPageNum] = useState(1)
  const [numPages, setNumPages] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>('')
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const loadPdf = async () => {
      try {
        const arrayBuffer = await file.arrayBuffer()
        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer })
        const pdfDoc = await loadingTask.promise
        setPdf(pdfDoc)
        setNumPages(pdfDoc.numPages)
        setLoading(false)
      } catch (err) {
        setError('Failed to load PDF')
        setLoading(false)
      }
    }
    loadPdf()
  }, [file])

  useEffect(() => {
    if (!pdf || !canvasRef.current) return

    const renderPage = async () => {
      const page = await pdf.getPage(pageNum)
      const viewport = page.getViewport({ scale: zoomLevel / 100 })
      const canvas = canvasRef.current!
      const context = canvas.getContext('2d')!

      canvas.height = viewport.height
      canvas.width = viewport.width

      const renderContext = {
        canvasContext: context,
        viewport: viewport,
      }

      await page.render(renderContext).promise
    }

    renderPage()
  }, [pdf, pageNum, zoomLevel])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-muted-foreground">Loading PDF...</div>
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

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-center gap-4 py-2 border-b bg-secondary/50">
        <Button
          variant="ghost"
          size="sm"
          disabled={pageNum <= 1}
          onClick={() => setPageNum((p) => Math.max(1, p - 1))}
        >
          <CaretLeft className="w-4 h-4" />
        </Button>
        <span className="text-sm text-muted-foreground">
          Page {pageNum} of {numPages}
        </span>
        <Button
          variant="ghost"
          size="sm"
          disabled={pageNum >= numPages}
          onClick={() => setPageNum((p) => Math.min(numPages, p + 1))}
        >
          <CaretRight className="w-4 h-4" />
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <div className="flex items-center justify-center p-8">
          <canvas ref={canvasRef} className="shadow-lg" />
        </div>
      </ScrollArea>
    </div>
  )
}
