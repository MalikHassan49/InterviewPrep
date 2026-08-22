import { GoogleGenAI } from "@google/genai";
import { env } from "../config/env.js";
import { cleanAIJSON } from "../utils/aiResponseCleaner.js";
import { interviewQuestionsSchema } from "../validators/interviewQuestion.validator.js";
import { generateContentWithRetry } from "../utils/geminiRetry.js";

console.log("Gemini APi KEY: ", env.GEMINI_API_KEY);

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

  const response = await generateContentWithRetry(
    ai,
    {
      model: "gemini-3.6-flash",
      contents: prompt
    }
  );
  console.log("Response: ", response);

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

  const response = await generateContentWithRetry(
    ai,
    {
      model: "gemini-3.6-flash",
      contents: prompt
    }
  );

  const rawString = response.text;

  const cleanResponse = cleanAIJSON(rawString);
  const parsedQuestions = JSON.parse(cleanResponse);
  console.log("Parsed Questions length: ", parsedQuestions.length);
  console.log("Parsed Questions: ", parsedQuestions);
  const validatedQuestions = interviewQuestionsSchema.parse(parsedQuestions);

  return validatedQuestions;
};

const generateInterviewFeedback = async (interviewContent) => {
  const prompt = `
  You are a Senior Technical Interviewer and Career Coach.

  Evaluate the candidate interview's performance based on the following interview questions and answers.

  INTERVIEW DATA: 
  ${interviewContent}

  Evaluation Criteria:

  1. Communication Skills (0-100)
  2. Technical Knowledge (0-100)
  3. Confidence (0-100)
  4. Problem Solving (0-100)
  5. Clarity (0-100)

  Return strengths:
  - 5 Minimum points

  Return improvements:
  - 5 Minimum points

  Return Recommendations:
  - Minimum 5 actionable recommendations

  Return summary:
  - 2 to 4 professional sentences

  IMPORTANT RULES:

  1. Return ONLY valid JSON.
  2. No markdown.
  3. No explanations.
  4. No code fences.
  5. Must be json.parse() compatible

  Return EXACTLY: 

  {
    "overallScore" : 0,
    "communication" : 0,
    "technical" : 0,
    "confidence" : 0,
    "problemSolving" : 0,
    "clarity" : 0,
    "summary" : "",
    "strengths" : [],
    "recommendations" : [],
    "improvements" : []
  }
  `;

  const response = await generateContentWithRetry(
    ai,
    {
      model: "gemini-3.6-flash",
      contents: prompt
    }
  );

  const rawString = response.text;

  const cleanResponse = cleanAIJSON(rawString);
  const parsedFeedback = JSON.parse(cleanResponse);

  return parsedFeedback;
}

export { analyzeResumeWithGemini, generateInterviewQuestions, generateInterviewFeedback }
