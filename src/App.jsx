import './App.css'
import { useState } from 'react'
import UploadForm from './components/UploadForm'
import ResumeAnalyzer from './components/ResumeAnalyzer'
import ScoreCard from './components/ScoreCard'
import './App.css'

function App() {
  const [resumeText, setResumeText] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [fileName, setFileName] = useState('')

  return (
    <div className="app">
      <h1>Resume Screener</h1>
      <p className="subtitle">AI-powered technical proficiency analysis</p>
      <UploadForm
        onTextExtracted={setResumeText}
        fileName={fileName}
        setFileName={setFileName}
      />
      {resumeText && (
        <ResumeAnalyzer
          resumeText={resumeText}
          setResult={setResult}
          setLoading={setLoading}
          loading={loading}
        />
      )}
      {result && <ScoreCard result={result} />}
    </div>
  )
}

export default App