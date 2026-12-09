import Button from "../../../components/ui/Button";

function JobDescriptionForm({ value, onChange, onAnalyze, isLoading }) {
  const MAX_CHARACTERS = 10000;
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          {/* <p className="step-number">STEP 01</p> */}
          <h2>Job Description</h2>
        </div>

        <span className="step-number">01</span>
      </div>

      <label htmlFor="job-description">Paste the job description below</label>

      <textarea
        id="job-description"
        value={value}
        onChange={(event) => {
          if (event.target.value.length <= MAX_CHARACTERS) {
            onChange(event.target.value);
          }
        }}
        placeholder="Paste the complete job description here..."
        rows={12}
      />

      <div className="input-footer">
        <span>
          {value.length.toLocaleString()} / {MAX_CHARACTERS.toLocaleString()}{" "}
          characters
        </span>

        <button
          type="button"
          className="text-button"
          onClick={() => onChange("")}
        >
          Clear
        </button>
      </div>

      <Button onClick={onAnalyze} disabled={!value.trim() || isLoading}>
        {isLoading ? "Analyzing..." : "Analyze Job Description"}
      </Button>

      <p className="form-tip">
        Tip: Include the complete job description for a more useful analysis.
      </p>
    </section>
  );
}

export default JobDescriptionForm;
