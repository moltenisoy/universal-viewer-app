import * as mammoth from 'mammoth'
import * as XLSX from 'xlsx'

export async function processTextFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      resolve(text || '')
    }
    reader.onerror = reject
    reader.readAsText(file)
  })
}

export async function processDocxFile(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer()
    const result = await mammoth.convertToHtml({ arrayBuffer })
    return result.value
  } catch (error) {
    console.error('Error processing DOCX:', error)
    throw new Error('Failed to process DOCX file')
  }
}

export async function processXlsxFile(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer()
    const workbook = XLSX.read(arrayBuffer, { type: 'array' })
    
    let html = '<div class="xlsx-document">'
    
    workbook.SheetNames.forEach((sheetName, index) => {
      const worksheet = workbook.Sheets[sheetName]
      const htmlTable = XLSX.utils.sheet_to_html(worksheet, { 
        id: `sheet-${index}`,
        editable: false 
      })
      
      html += `
        <div class="xlsx-sheet" data-sheet="${sheetName}">
          <h3 class="xlsx-sheet-title">${sheetName}</h3>
          ${htmlTable}
        </div>
      `
    })
    
    html += '</div>'
    return html
  } catch (error) {
    console.error('Error processing XLSX:', error)
    throw new Error('Failed to process Excel file')
  }
}

export function getLanguageFromExtension(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase()
  const languageMap: Record<string, string> = {
    'js': 'javascript',
    'ts': 'typescript',
    'tsx': 'typescript',
    'jsx': 'javascript',
    'json': 'json',
    'xml': 'xml',
    'html': 'html',
    'css': 'css',
    'py': 'python',
    'java': 'java',
    'cpp': 'cpp',
    'c': 'c',
    'cs': 'csharp',
    'php': 'php',
    'rb': 'ruby',
    'go': 'go',
    'rs': 'rust',
    'sql': 'sql',
    'sh': 'bash',
    'yml': 'yaml',
    'yaml': 'yaml',
    'md': 'markdown',
    'log': 'plaintext',
    'txt': 'plaintext',
  }
  return languageMap[ext || ''] || 'plaintext'
}
