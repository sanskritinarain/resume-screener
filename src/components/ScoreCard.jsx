function ScoreBar({ label, score, colorClass }) {
  return (
    <div className="score-bar">
      <div className="score-label">
        <span>{label}</span>
        <span>{score}/10</span>
      </div>
      <div className="bar-track">
        <div
          className={`bar-fill ${colorClass}`}
          style={{ width: `${score * 10}%` }}
        />
      </div>
    </div>
  )
}

function ScoreCard({ result }) {
  return (
    <div className="scorecard">

      <div className="candidate-header">
        <h2>{result.name}</h2>
        <span className={`rank-badge rank-${result.rank.toLowerCase().replace('-', '')}`}>
          {result.rank}
        </span>
      </div>

      <p className="summary">{result.summary}</p>

      <div className="overall-score">
        <div>
          <div className="score-circle">{result.scores.overall}</div>
          <div className="score-circle-label">Overall</div>
        </div>
        <div style={{ flex: 1 }}>
          <ScoreBar label="Technical Depth" score={result.scores.technical_depth} colorClass="technical_depth" />
          <ScoreBar label="Project Quality" score={result.scores.project_quality} colorClass="project_quality" />
          <ScoreBar label="Stack Breadth"   score={result.scores.stack_breadth}   colorClass="stack_breadth" />
        </div>
      </div>

      <div className="section">
        <h3>Experience</h3>
        <p>{result.experience_years} year(s) of experience</p>
      </div>

      <div className="section">
        <h3>Projects</h3>
        {result.projects.map((p, i) => (
          <div key={i} className="project-card">
            <strong>{p.name}</strong>
            <p>{p.description}</p>
            <div className="tags">
              {p.tech_stack.map((t, j) => (
                <span key={j} className="tag">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="section">
        <h3>Skills</h3>
        <div className="tags">
          {[...result.skills.languages, ...result.skills.frameworks, ...result.skills.tools].map((s, i) => (
            <span key={i} className="tag">{s}</span>
          ))}
        </div>
      </div>

      <div className="section">
        <h3>AI Reasoning</h3>
        <p>{result.reasoning}</p>
      </div>

    </div>
  )
}

export default ScoreCard