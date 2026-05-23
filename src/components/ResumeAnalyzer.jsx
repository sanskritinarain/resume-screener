const API_KEY = import.meta.env.VITE_GROQ_API_KEY

async function analyzeResume(resumeText) {
  const prompt = `You are a technical recruiter AI. Analyze this resume and return ONLY valid JSON, no markdown, no explanation, no code blocks.

Return exactly this format:
{
  "name": "candidate name",
  "summary": "2 sentence summary of the candidate",
  "experience_years": 2,
  "projects": [
    {
      "name": "project name",
      "description": "what it does in one line",
      "tech_stack": ["tech1", "tech2"]
    }
  ],
  "skills": {
    "languages": ["Python", "JavaScript"],
    "frameworks": ["React", "FastAPI"],
    "tools": ["Docker", "Git"]
  },
  "scores": {
    "technical_depth": 7,
    "project_quality": 8,
    "stack_breadth": 6,
    "overall": 7
  },
  "rank": "Mid-level",
  "reasoning": "2-3 sentences explaining the ranking"
}

Scores are out of 10. Rank must be one of: Intern, Junior, Mid-level, Senior, Staff.

Resume:
${resumeText}`

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3
    })
  })

  const data = await response.json()
  if (!response.ok) {
    throw new Error(`API Error: ${data.error?.message || response.status}`)
  }
  const text = data.choices[0].message.content
  return JSON.parse(text.replace(/```json|```/g, '').trim())
}

function ResumeAnalyzer({ resumeText, setResult, setLoading, loading }) {
  async function handleAnalyze() {
    setLoading(true)
    try {
      const result = await analyzeResume(resumeText)
      setResult(result)
    } catch (err) {
      alert(err.message)
      console.error(err)
    }
    setLoading(false)
  }

  return (
    <div className="analyze-box">
      <p>✅ Resume loaded. Ready to analyze.</p>
      <button className="analyze-btn" onClick={handleAnalyze} disabled={loading}>
        {loading ? 'Analyzing...' : '✨ Analyze Resume'}
      </button>
    </div>
  )
}

export default ResumeAnalyzer