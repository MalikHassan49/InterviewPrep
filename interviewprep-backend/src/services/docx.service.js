import axios from "axios";
import mammoth from "mammoth";

const extractTextFromDOCX = async (docxUrl) => {
  try {
    // Download DOCX file
    const response = await axios(docxUrl, {
      responseType: "arraybuffer"
    })
    // Convert binary data into Node Buffer
    const docxBuffer = Buffer.from(response.data);
    // Extract text from docx
    const result = await mammoth.extractRawText({ buffer: docxBuffer });
    return result.value;
  } catch (error) {
    console.log("Failed to extract DOCX text", error);
  }
  return null;
}

export { extractTextFromDOCX }