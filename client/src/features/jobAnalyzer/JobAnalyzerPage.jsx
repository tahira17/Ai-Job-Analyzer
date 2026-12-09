import { useState } from "react";
import JobDescriptionForm from "./components/JobDescriptionForm";
import AnalysisResults from "./components/AnalysisResults";
import analyzeJob from "../../components/services/jobAnalyzerApi";

function JobAnalyzerPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    setIsLoading(true);
    setError("");

    try {
      const result = await analyzeJob(jobDescription);

      setAnalysis(result);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="analyzer-page" id="analyzer">
      <div className="page-heading">
        <p className="eyebrow">AI-POWERED CAREER TOOL</p>
        <h1>Understand the job before you apply.</h1>
        <p>
          Paste a job description and discover its key skills, responsibilities,
          and interview preparation points.
        </p>
      </div>

      <div className="analyzer-grid">
        <JobDescriptionForm
          value={jobDescription}
          onChange={setJobDescription}
          onAnalyze={handleAnalyze}
          isLoading={isLoading}
        />

        <AnalysisResults
          analysis={analysis}
          isLoading={isLoading}
          error={error}
        />
      </div>
    </section>
  );
}

export default JobAnalyzerPage;
