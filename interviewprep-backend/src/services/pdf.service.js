import axios from "axios";
import { PDFParse } from "pdf-parse";

const extractTextFromPDF = async (pdfUrl) => {
  try {
    const response = await axios.get(pdfUrl, {
      responseType: "arraybuffer"
    });
    // convert pdf binary to node buffer
    const pdfBuffer = Buffer.from(response.data);
    // give buffer to pdf-parse
    const pdfParse = new PDFParse({ data: pdfBuffer });
    const result = await pdfParse.getText();
    console.log("Result: ", result);
    return result.text;
  } catch (error) {
    console.log("Failed to extract PDF text", error);
    return null;
  }
}

export { extractTextFromPDF }