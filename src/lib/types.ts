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

export interface ImageViewerState {
  scale: number
  translateX: number
  translateY: number
  isDragging: boolean
}

export type PlaybackState = 'playing' | 'paused' | 'stopped'
