import { GoogleGenAI } from "@google/genai";

async function analyzeJobDescription(jobDescription) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    const error = new Error("Gemini API key is missing.");
    error.code = "CONFIG_ERROR";
    throw error;
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",

      contents: `
        Analyze the following job description.

        Extract:
        1. A concise job overview.
        2. Required technical and professional skills.
        3. Preferred or optional skills.
        4. Main job responsibilities.
        5. Candidate qualifications.
        6. Five relevant interview questions.

        Only include information supported by the job description.
        Do not invent requirements.
        If a category has no information, return an empty array.

        If the input is not a job description, explain that in the
        summary and return empty arrays for all other categories.

        JOB DESCRIPTION:
        ${jobDescription}
      `,

      config: {
        systemInstruction:
          "You are an expert technical recruiter and career analyst. Return accurate, structured job analysis.",

        responseMimeType: "application/json",

        responseJsonSchema: {
          type: "object",
          properties: {
            summary: { type: "string" },
            requiredSkills: {
              type: "array",
              items: { type: "string" },
            },
            preferredSkills: {
              type: "array",
              items: { type: "string" },
            },
            responsibilities: {
              type: "array",
              items: { type: "string" },
            },
            qualifications: {
              type: "array",
              items: { type: "string" },
            },
            interviewQuestions: {
              type: "array",
              items: { type: "string" },
            },
          },
          required: [
            "summary",
            "requiredSkills",
            "preferredSkills",
            "responsibilities",
            "qualifications",
            "interviewQuestions",
          ],
          additionalProperties: false,
        },
      },
    });

    if (!response.text) {
      const error = new Error("Gemini returned an empty response.");
      error.code = "EMPTY_RESPONSE";
      throw error;
    }

    return JSON.parse(response.text);
  } catch (error) {
    if (error.code) throw error;

    const status = error.status || error.statusCode;
    const message = error.message?.toLowerCase() || "";

    const apiError = new Error("Gemini API request failed.");

    if (
      status === 429 ||
      message.includes("quota") ||
      message.includes("rate limit")
    ) {
      apiError.code = "RATE_LIMIT";
    } else if (
      status === 503 ||
      status === 502 ||
      status === 504 ||
      message.includes("overloaded") ||
      message.includes("unavailable")
    ) {
      apiError.code = "GEMINI_BUSY";
    } else if (status === 401 || status === 403) {
      apiError.code = "AUTH_ERROR";
    } else {
      apiError.code = "GEMINI_ERROR";
    }

    throw apiError;
  }
}

export default analyzeJobDescription;
