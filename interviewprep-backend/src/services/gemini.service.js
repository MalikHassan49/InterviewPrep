import { GoogleGenAI } from "@google/genai";
import { env } from "../config/env.js";
import { cleanAIJSON } from "../utils/aiResponseCleaner.js";
import { interviewQuestionsSchema } from "../validators/interviewQuestion.validator.js";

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
    "strengths" : [],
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


const generateInterviewQuestions = async (analysis) => {
  const prompt = `
  You are an expert technical interviewer.
  Based on the following resume analysis.

  ATS Score:
  ${analysis.atsScore}

  Strengths:
  ${analysis.strengths.join(", ")}

  Areas to Improve: 
  ${analysis.areasToImprove.join(", ")}

  Generate exactly 10 interview questions.

  Requirements:
  - 7 Technical Questions
  - 3 Behavioral Questions

  Difficulty Distribution:
  - 3 Easy
  - 4 Medium
  - 3 Hard

  Return ONLY valid JSON.

  [
    {
      "question" : "What is react hooks?",
      "category" : "Technical",
      "difficulty" : "Medium"
    }
  ]

  Do not include markdown.
  Do not include code fences.
  Do not include explanation.
  RETURN JSON only.
  `

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt
  });

  const rawString = response.text;

  const cleanResponse = cleanAIJSON(rawString);
  const parsedQuestions = JSON.parse(cleanResponse);
  const validatedQuestions = interviewQuestionsSchema.parse(parsedQuestions);

  return validatedQuestions;
};

export { analyzeResumeWithGemini, generateInterviewQuestions }
