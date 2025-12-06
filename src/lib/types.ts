export type FileType = 'text' | 'pdf' | 'image' | 'word' | 'excel' | 'unsupported'

export interface DocumentTab {
  id: string
  name: string
  type: FileType
  content: File | string
  zoomLevel: number
}

export interface ViewerState {
  tabs: DocumentTab[]
  activeTabId: string | null
}
