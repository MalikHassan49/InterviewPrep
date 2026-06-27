import { extractResumeText } from "./resumeTextExtractor.js";
import { analyzeResumeWithGemini } from "./gemini.service.js";
import { geminiAnalysisSchema } from "../validators/gemini.validator.js";
import { cleanAIArray } from "../utils/aiResponseCleaner.js";

export const generateAnalysis = async (resume) => {
  // text extract
  const resumeText = await extractResumeText(resume.resumeUrl, resume.mimeType);

  if (!resumeText) {
    throw new ApiError(500, "Failed to extract text");
  }

  const geminiResponse = await analyzeResumeWithGemini(resumeText);

  if (!geminiResponse) {
    throw new ApiError(500, "Failed to get analyze resume from gemini");
  }

  // validation
  let parsedData;
  try {
    parsedData = geminiAnalysisSchema.parse(JSON.parse(geminiResponse));

  } catch (error) {
    console.log("Gemini response validation failed ", error);

    throw new ApiError(500, "Invalid response received from AI model");
  }
  console.log("Parsed Data: ", parsedData);

  // cleaning
  parsedData.strengths = cleanAIArray(parsedData.strengths);
  parsedData.areasToImprove = cleanAIArray(parsedData.areasToImprove);
  parsedData.missingKeywords = cleanAIArray(parsedData.missingKeywords);
  parsedData.recommendations = cleanAIArray(parsedData.recommendations);

  return parsedData;
}