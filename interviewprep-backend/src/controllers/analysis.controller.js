import { Resume } from "../models/resume.model.js";
import { analyzeResumeWithGemini } from "../services/gemini.service.js";
import { extractTextFromPDF } from "../services/pdf.service.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js"


const analyzeResume = asyncHandler(async (req, res) => {
  console.log("Analyze resume API HIT!");
  const userId = req.user?._id;

  const resume = await Resume.findOne({
    owner: userId
  });

  if (!resume) {
    throw new ApiError(404, "Resume not found");
  }

  const resumeText = await extractTextFromPDF(resume.resumeUrl);

  if (!resumeText) {
    throw new ApiError(500, "Failed to extract text");
  }

  const geminiResponse = await analyzeResumeWithGemini(resumeText);

  console.log("Gemini Response: ", geminiResponse);

  const parsedData = JSON.parse(geminiResponse);
  console.log("Parsed Data: ", parsedData);

  console.log("Resume Text: ", resumeText);
  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        {
          text: resumeText
        },
        "Resume Text extracted successfully"
      )
    )
}
)

export { analyzeResume }