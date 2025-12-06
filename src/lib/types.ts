export interface MediaFile {
  id: string
  name: string
  type: 'audio' | 'video'
  url: string
  file: File
  duration?: number
}

export interface ImageFile {
  id: string
  name: string
  url: string
  file: File
  width?: number
  height?: number
  loaded: boolean
}

export interface DocumentFile {
  id: string
  name: string
  type: 'text' | 'pdf' | 'docx' | 'xlsx' | 'doc'
  url: string
  file: File
  content?: string
  loaded: boolean
}

export interface ImageViewerState {
  scale: number
  translateX: number
  translateY: number
  isDragging: boolean
}

export interface DocumentViewerState {
  scale: number
  selectedText?: string
}

export type PlaybackState = 'playing' | 'paused' | 'stopped'
