import { useRef } from 'react'
import * as pdfjsLib from 'pdfjs-dist'

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString()

function UploadForm({ onTextExtracted, fileName, setFileName }) {
  const inputRef = useRef()

  async function handleFile(file) {
    if (!file) return
    setFileName(file.name)

    if (file.type === 'application/pdf') {
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
      let text = ''
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const content = await page.getTextContent()
        text += content.items.map(item => item.str).join(' ') + '\n'
      }
      onTextExtracted(text)
    } else {
      const text = await file.text()
      onTextExtracted(text)
    }
  }

  function handleDrop(e) {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    handleFile(file)
  }

  return (
    <div
      className="upload-box"
      onDrop={handleDrop}
      onDragOver={e => e.preventDefault()}
      onClick={() => inputRef.current.click()}
    >
      <div className="upload-icon">📄</div>
      <h3>Drop your resume here</h3>
      <p>Supports PDF and TXT files</p>
      <div className="upload-btn">Browse File</div>
      {fileName && (
        <div className="file-loaded">
          ✅ {fileName}
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.txt"
        onChange={e => handleFile(e.target.files[0])}
      />
    </div>
  )
}

export default UploadForm