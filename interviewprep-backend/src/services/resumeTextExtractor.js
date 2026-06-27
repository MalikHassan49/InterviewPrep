import { ApiError } from "../utils/ApiError.js";
import { extractTextFromDOCX } from "./docx.service.js";
import { extractTextFromPDF } from "./pdf.service.js";

const extractResumeText = async (resumeUrl, mimeType) => {
  if (!resumeUrl) {
    return null;
  }

  if (mimeType === "application/pdf") {
    return await extractTextFromPDF(resumeUrl);
  }

  if (mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    return await extractTextFromDOCX(resumeUrl);
  }
 
  throw new ApiError(400, "Only PDF and DOCX resume files are supported");
};

export { extractResumeText };