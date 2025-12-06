import { useState, useCallback, useRef, useEffect } from 'react'
import { ImageViewerState } from '@/lib/types'

const MIN_SCALE = 0.1
const MAX_SCALE = 5
const ZOOM_SPEED = 0.1

export function useImageViewer() {
  const [state, setState] = useState<ImageViewerState>({
    scale: 1,
    translateX: 0,
    translateY: 0,
    isDragging: false,
  })

  const dragStartPos = useRef({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  const resetView = useCallback(() => {
    setState({
      scale: 1,
      translateX: 0,
      translateY: 0,
      isDragging: false,
    })
  }, [])

  const fitToScreen = useCallback(() => {
    setState(prev => ({
      ...prev,
      scale: 1,
      translateX: 0,
      translateY: 0,
    }))
  }, [])

  const zoomIn = useCallback(() => {
    setState(prev => ({
      ...prev,
      scale: Math.min(prev.scale + ZOOM_SPEED, MAX_SCALE),
    }))
  }, [])

  const zoomOut = useCallback(() => {
    setState(prev => ({
      ...prev,
      scale: Math.max(prev.scale - ZOOM_SPEED, MIN_SCALE),
    }))
  }, [])

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault()
    
    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    setState(prev => {
      const delta = e.deltaY > 0 ? -ZOOM_SPEED : ZOOM_SPEED
      const newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, prev.scale + delta))
      
      if (newScale === prev.scale) return prev

      const scaleRatio = newScale / prev.scale
      
      const newTranslateX = mouseX - (mouseX - prev.translateX) * scaleRatio
      const newTranslateY = mouseY - (mouseY - prev.translateY) * scaleRatio

      return {
        ...prev,
        scale: newScale,
        translateX: newTranslateX,
        translateY: newTranslateY,
      }
    })
  }, [])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return
    
    dragStartPos.current = {
      x: e.clientX - state.translateX,
      y: e.clientY - state.translateY,
    }
    
    setState(prev => ({ ...prev, isDragging: true }))
  }, [state.translateX, state.translateY])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!state.isDragging) return

    const newX = e.clientX - dragStartPos.current.x
    const newY = e.clientY - dragStartPos.current.y

    setState(prev => ({
      ...prev,
      translateX: newX,
      translateY: newY,
    }))
  }, [state.isDragging])

  const handleMouseUp = useCallback(() => {
    setState(prev => ({ ...prev, isDragging: false }))
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [handleWheel])

  useEffect(() => {
    if (state.isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [state.isDragging, handleMouseMove, handleMouseUp])

  return {
    state,
    containerRef,
    resetView,
    fitToScreen,
    zoomIn,
    zoomOut,
    handleMouseDown,
  }
}
