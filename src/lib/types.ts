export interface MediaFile {
  id: string
  name: string
  type: 'audio' | 'video'
  url: string
  file: File
  duration?: number
}

export type PlaybackState = 'playing' | 'paused' | 'stopped'
