import { useState, useCallback } from 'react'
import { DocumentViewerState } from '@/lib/types'

export function useDocumentViewer() {
  const [state, setState] = useState<DocumentViewerState>({
    scale: 1,
    selectedText: undefined,
  })

  const zoomIn = useCallback(() => {
    setState(prev => ({
      ...prev,
      scale: Math.min(prev.scale + 0.25, 5)
    }))
  }, [])

  const zoomOut = useCallback(() => {
    setState(prev => ({
      ...prev,
      scale: Math.max(prev.scale - 0.25, 0.5)
    }))
  }, [])

  const resetZoom = useCallback(() => {
    setState(prev => ({
      ...prev,
      scale: 1
    }))
  }, [])

  const setScale = useCallback((scale: number) => {
    setState(prev => ({
      ...prev,
      scale: Math.max(0.5, Math.min(scale, 5))
    }))
  }, [])

  const setSelectedText = useCallback((text: string | undefined) => {
    setState(prev => ({
      ...prev,
      selectedText: text
    }))
  }, [])

  return {
    scale: state.scale,
    selectedText: state.selectedText,
    zoomIn,
    zoomOut,
    resetZoom,
    setScale,
    setSelectedText,
  }
}
