import express from "express";
import analyzeJobDescription from "../services/jobAnalyzer.js";

const router = express.Router();

router.post("/analyze-job", async (req, res) => {
  const { jobDescription } = req.body;

  if (!jobDescription || !jobDescription.trim()) {
    return res.status(400).json({
      success: false,
      message: "Job description is required.",
    });
  }

  try {
    const analysis = await analyzeJobDescription(jobDescription);

    return res.status(200).json({
      success: true,
      analysis,
    });
  } catch (error) {
    console.error("Job analysis error:", error);

    const errors = {
      CONFIG_ERROR: {
        status: 500,
        message:
          "The AI service is not configured correctly. Please try again later.",
      },
      RATE_LIMIT: {
        status: 429,
        message:
          "We've reached the AI service limit. Please try again shortly.",
      },
      GEMINI_BUSY: {
        status: 503,
        message: "Gemini is currently busy. Please try again in a moment.",
      },
      AUTH_ERROR: {
        status: 503,
        message:
          "The AI service is temporarily unavailable. Please try again later.",
      },
      EMPTY_RESPONSE: {
        status: 502,
        message: "The AI service returned an empty response. Please try again.",
      },
      GEMINI_ERROR: {
        status: 502,
        message:
          "Something went wrong while analyzing your job description. Please try again.",
      },
    };

    const result = errors[error.code] || {
      status: 500,
      message: "Something went wrong on our server. Please try again.",
    };

    return res.status(result.status).json({
      success: false,
      message: result.message,
    });
  }
});

export default router;
