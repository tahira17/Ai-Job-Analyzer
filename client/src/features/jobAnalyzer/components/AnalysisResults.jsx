import { useState, useEffect } from "react";

const loadingMessages = [
  "AI is analyzing your job description...",
  "Identifying required technical skills...",
  "Breaking down key responsibilities...",
  "Reviewing qualifications and requirements...",
  "Preparing relevant interview questions...",
  "Almost there! Your results are being prepared...",
];

function AnalysisResults({ analysis, isLoading, error }) {
  const [showQuestions, setShowQuestions] = useState(false);
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (!isLoading) return;

    const startTime = Date.now();

    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;

      // const nextProgress = Math.min(Math.floor((elapsed / 20000) * 90), 90);
      let nextProgress;

      if (elapsed < 5000) {
        // Move quickly at the beginning
        nextProgress = Math.floor((elapsed / 5000) * 65);
      } else {
        // Slow down as the analysis continues
        nextProgress = Math.min(
          65 + Math.floor(((elapsed - 5000) / 15000) * 20),
          85,
        );
      }

      setProgress(nextProgress);

      setProgress(nextProgress);
    }, 250);

    const messageTimer = setInterval(() => {
      setMessageIndex((current) => (current + 1) % loadingMessages.length);
    }, 2500);

    return () => {
      clearInterval(progressTimer);
      clearInterval(messageTimer);
    };
  }, [isLoading]);

  const displayProgress = analysis && !isLoading && !error ? 100 : progress;

  return (
    <section className="panel results-panel">
      <div className="panel-heading">
        <div>
          <h2>Analysis Results</h2>
          <p className="results-subtitle">
            Insights extracted from the job description
          </p>
        </div>

        {analysis && !isLoading && !error && (
          <span className="analysis-status">Completed</span>
        )}
      </div>
      {isLoading ? (
        <div className="results-message loading-content">
          <div
            className="progress-circle"
            style={{ "--progress": `${displayProgress}%` }}
          >
            <span>{displayProgress}%</span>
          </div>

          <h3>Analyzing your job description</h3>

          <p className="loading-message" key={messageIndex}>
            <span className="loading-sparkle">✦</span>
            {loadingMessages[messageIndex]}
          </p>
        </div>
      ) : error ? (
        <div className="results-message">
          <h3>Analysis failed</h3>
          <p>{error}</p>
        </div>
      ) : !analysis ? (
        <div className="results-message">
          <div className="empty-icon">✦</div>
          <h3>Your analysis will appear here</h3>
          <p>
            Submit a job description to see its key requirements, skills and
            interview preparation insights.
          </p>
        </div>
      ) : (
        <div className="analysis-content">
          <div className="result-overview">
            <div className="result-label">JOB OVERVIEW</div>
            <p>{analysis.summary}</p>
          </div>

          <div className="result-grid">
            <div className="result-card">
              <div className="result-card-heading">
                <span className="result-dot required-dot" />
                <h3>Required Skills</h3>
              </div>

              <div className="skill-list">
                {analysis.requiredSkills.map((skill) => (
                  <span className="skill-badge" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {analysis.preferredSkills.length > 0 && (
              <div className="result-card">
                <div className="result-card-heading">
                  <span className="result-dot preferred-dot" />
                  <h3>Preferred Skills</h3>
                </div>

                <div className="skill-list">
                  {analysis.preferredSkills.map((skill) => (
                    <span className="skill-badge preferred-badge" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="result-card">
              <div className="result-card-heading">
                <h3>Responsibilities</h3>
              </div>

              <ul className="result-list">
                {analysis.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {analysis.qualifications.length > 0 && (
              <div className="result-card">
                <div className="result-card-heading">
                  <h3>Qualifications</h3>
                </div>

                <ul className="result-list">
                  {analysis.qualifications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="questions-card">
            <button
              type="button"
              className="questions-toggle"
              onClick={() => setShowQuestions((previous) => !previous)}
              aria-expanded={showQuestions}
            >
              <div>
                <h3>Interview Preparation</h3>
                <p>{analysis.interviewQuestions.length} suggested questions</p>
              </div>

              <span
                className={`questions-arrow ${showQuestions ? "open" : ""}`}
              >
                ↓
              </span>
            </button>

            {showQuestions && (
              <ol className="question-list">
                {analysis.interviewQuestions.map((question, index) => (
                  <li key={question}>
                    <span className="question-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {question}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default AnalysisResults;
