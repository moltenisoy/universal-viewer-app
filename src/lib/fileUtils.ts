import { FileType } from './types'

export function detectFileType(fileName: string): FileType {
  const extension = fileName.split('.').pop()?.toLowerCase()
  
  if (!extension) return 'unsupported'
  
  const textExtensions = ['txt', 'log', 'json', 'xml', 'md', 'csv', 'js', 'ts', 'tsx', 'jsx', 'html', 'css', 'yaml', 'yml']
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'svg', 'webp']
  const pdfExtensions = ['pdf']
  const wordExtensions = ['doc', 'docx']
  const excelExtensions = ['xls', 'xlsx']
  
  if (textExtensions.includes(extension)) return 'text'
  if (imageExtensions.includes(extension)) return 'image'
  if (pdfExtensions.includes(extension)) return 'pdf'
  if (wordExtensions.includes(extension)) return 'word'
  if (excelExtensions.includes(extension)) return 'excel'
  
  return 'unsupported'
}

export function getLanguageFromExtension(fileName: string): string {
  const extension = fileName.split('.').pop()?.toLowerCase()
  
  const languageMap: Record<string, string> = {
    'js': 'javascript',
    'jsx': 'javascript',
    'ts': 'typescript',
    'tsx': 'typescript',
    'json': 'json',
    'xml': 'xml',
    'html': 'html',
    'css': 'css',
    'md': 'markdown',
    'yaml': 'yaml',
    'yml': 'yaml',
    'log': 'log',
    'txt': 'plaintext'
  }
  
  return languageMap[extension || ''] || 'plaintext'
}
