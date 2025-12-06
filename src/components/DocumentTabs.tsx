import { useState } from 'react'
import { DocumentFile } from '@/lib/types'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  X, 
  FileText, 
  FilePdf, 
  FileDoc, 
  Table,
  MagnifyingGlassPlus,
  MagnifyingGlassMinus,
  ArrowsOut
} from '@phosphor-icons/react'
import { TextViewer } from './TextViewer'
import { PDFViewer } from './PDFViewer'
import { OfficeViewer } from './OfficeViewer'
import { useDocumentViewer } from '@/hooks/use-document-viewer'
import { getLanguageFromExtension } from '@/lib/document-processor'

interface DocumentTabsProps {
  documents: DocumentFile[]
  onRemoveDocument: (index: number) => void
}

export function DocumentTabs({ documents, onRemoveDocument }: DocumentTabsProps) {
  const [activeTab, setActiveTab] = useState(0)
  const { scale, zoomIn, zoomOut, resetZoom } = useDocumentViewer()

  if (documents.length === 0) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted-foreground text-lg">No documents loaded</p>
      </div>
    )
  }

  const activeDocument = documents[activeTab]

  const getFileIcon = (type: DocumentFile['type']) => {
    switch (type) {
      case 'pdf':
        return <FilePdf className="h-4 w-4" />
      case 'docx':
      case 'doc':
        return <FileDoc className="h-4 w-4" />
      case 'xlsx':
        return <Table className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const handleRemoveTab = (index: number, e: React.MouseEvent) => {
    e.stopPropagation()
    
    if (activeTab === index && documents.length > 1) {
      setActiveTab(Math.max(0, index - 1))
    } else if (activeTab > index) {
      setActiveTab(activeTab - 1)
    }
    
    onRemoveDocument(index)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="border-b border-border bg-card">
        <div className="flex items-center justify-between px-4 py-2">
          <ScrollArea className="flex-1 mr-4">
            <div className="flex items-center gap-1 min-w-max pr-4">
              {documents.map((doc, index) => (
                <button
                  key={doc.id}
                  onClick={() => setActiveTab(index)}
                  className={`
                    group relative flex items-center gap-2 px-3 py-2 rounded-md text-sm
                    transition-all duration-200
                    ${activeTab === index 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-secondary/50 text-secondary-foreground hover:bg-secondary'
                    }
                  `}
                >
                  {getFileIcon(doc.type)}
                  <span className="max-w-[150px] truncate font-mono">
                    {doc.name}
                  </span>
                  <button
                    onClick={(e) => handleRemoveTab(index, e)}
                    className={`
                      p-0.5 rounded hover:bg-background/20
                      ${activeTab === index ? 'opacity-70 hover:opacity-100' : 'opacity-0 group-hover:opacity-70 hover:opacity-100'}
                      transition-opacity
                    `}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </button>
              ))}
            </div>
          </ScrollArea>

          <div className="flex items-center gap-1 border-l border-border pl-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={zoomOut}
              disabled={scale <= 0.5}
              title="Zoom Out"
            >
              <MagnifyingGlassMinus className="h-4 w-4" />
            </Button>
            <span className="text-sm font-mono text-muted-foreground min-w-[4rem] text-center">
              {Math.round(scale * 100)}%
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={zoomIn}
              disabled={scale >= 5}
              title="Zoom In"
            >
              <MagnifyingGlassPlus className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={resetZoom}
              title="Reset Zoom"
            >
              <ArrowsOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        {activeDocument.type === 'text' && activeDocument.content && (
          <TextViewer
            content={activeDocument.content}
            filename={activeDocument.name}
            language={getLanguageFromExtension(activeDocument.name)}
            scale={scale}
          />
        )}

        {activeDocument.type === 'pdf' && (
          <PDFViewer
            file={activeDocument.file}
            scale={scale}
          />
        )}

        {(activeDocument.type === 'docx' || activeDocument.type === 'doc' || activeDocument.type === 'xlsx') && (
          <OfficeViewer
            file={activeDocument.file}
            type={activeDocument.type}
            scale={scale}
          />
        )}
      </div>
    </div>
  )
}
