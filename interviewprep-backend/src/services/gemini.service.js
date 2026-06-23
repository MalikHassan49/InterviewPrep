import { GoogleGenAI } from "@google/genai";
import { env } from "../config/env.js";

const ai = new GoogleGenAI({
  apiKey: env.GEMINI_API_KEY
});

const analyzeResumeWithGemini = async (resumeText) => {
  const prompt = `
  You are an expert ATS Resume Analyzer.

  Analyze the following resume and provide a professional ATS evaluation.

  RESUME:
  ${resumeText}

  IMPORTANT RULES:

  1.Return ONLY valid JSON.
  2. Do NOT return markdown.
  3. Do NOT use \`\`\`json.
  4. Do NOT use \`\`\`.
  5. Do NOT add explanations before or after JSON.
  6. Do NOT add notes.
  7. Output must be valid JSOn parsable by JSON.parse().

  Return EXACTLY this structure:

  {
    "atsScore": 0,
    "keywordMatch": 0,
    "missingKeywordsCount": 0,
    "strengths" : 0,
    "areasToImprove": [],
    "missingKeywords": [],
    "recommendations": []
  }

  Evaluation Guidelines:

  - atsScore must be between 0 and 100.
  - keywordMatch should be between 0 and 100.
  - missingKeywordsCount should equal missingKeywords length.
  - strengths should contain 3 to 5 points.
  - missingKeywords should contain relevant technical or professional keywords.
  - recommendations should contain actionable improvements.

  Return ONLY JSON.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt
  });

  return response.text;
};

export { analyzeResumeWithGemini }
