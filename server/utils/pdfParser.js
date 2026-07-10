import fs from "fs/promises";
import pdfParse from "pdf-parse/lib/pdf-parse.js";

/**
 * Extract text from a PDF file on disk
 * @param {string} filePath - Path to PDF file
 * @returns {Promise<{text: string, numPages: number, info: any}>}
 */
export const extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = await fs.readFile(filePath);

    // pdf-parse accepts a Buffer (Node) just fine.
    const result = await pdfParse(dataBuffer);

    return {
      text: result.text ?? "",
      numPages: result.numpages ?? 0,
      info: result.info,
    };
  } catch (error) {
    console.error("PDF parsing error:", error);
    throw new Error("Failed to extract text from PDF");
  }
};