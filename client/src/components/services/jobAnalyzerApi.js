const API_URL = "https://ai-job-analyzer-api.vercel.app/api";

async function analyzeJob(jobDescription) {
  let response;

  try {
    response = await fetch(`${API_URL}/analyze-job`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ jobDescription }),
    });
  } catch {
    throw new Error(
      "Unable to connect to the analysis server. Please try again later.",
    );
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to analyze job description.");
  }

  return data.analysis;
}

export default analyzeJob;
