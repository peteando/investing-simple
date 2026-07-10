// import dotenv from 'dotenv';
// import { GoogleGenAI } from "@google/genai";

// dotenv.config();

// const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// if (!process.env.GEMINI_API_KEY) {
//   console.error('FATAL ERROR: GEMINI_API_KEY is not set in the environment variables.');
//   process.exit(1);
// }


// /**
//  * Generate flashcards from text
//  * @param {string} text - Document text
//  * @param {number} count - Number of flashcards to generate
//  * @returns {Promise<Array<{question: string, answer: string, difficulty: string}>>}
//  */
// export const generateFlashcards = async (text, count = 10) => {
//   const prompt = `Generate exactly ${count} educational flashcards from the following text. 
//   Format each flashcard as:
//   Q: [Clear, specific question]
//   A: [Concise, accurate answer]
//   D: [Difficulty level: easy, medium, or hard]
  
//   Separate each flashcard with "---"
  
//   Text:
//   ${text.substring(0, 15000)}`;

//   try {

//     const response = await ai.models.generateContent({
//       model: "gemini-2.5-flash-lite",
//       contents: prompt,
//     });

//     const generatedText = response.text;
    
//     // Parse the response
//     const flashcards = [];
//     const cards = generatedText.split('---').filter(c => c.trim());
    
//     for (const card of cards) {
//       const lines = card.trim().split('\n');
//       let question = '', answer = '', difficulty = 'medium';
      
//       for (const line of lines) {
//         if (line.startsWith('Q:')) {
//           question = line.substring(2).trim();
//         } else if (line.startsWith('A:')) {
//           answer = line.substring(2).trim();
//         } else if (line.startsWith('D:')) {
//           const diff = line.substring(2).trim().toLowerCase();
//           if (['easy', 'medium', 'hard'].includes(diff)) {
//             difficulty = diff;
//           }
//         }
//       }
      
//       if (question && answer) {
//         flashcards.push({ question, answer, difficulty });
//       }
//     }
    
//     return flashcards.slice(0, count);
//   } catch (error) {
//     console.error('Gemini API error:', error);
//     throw new Error('Failed to generate flashcards');
//   }
// };

// /**
//  * Generate quiz questions
//  * @param {string} text - Document text
//  * @param {number} numQuestions - Number of questions
//  * @returns {Promise<Array<{question: string, options: Array, correctAnswer: string, explanation: string, difficulty: string}>>}
//  */
// export const generateQuiz = async (text, numQuestions = 5) => {
//   const prompt = `Generate exactly ${numQuestions} multiple choice questions from the following text.
//   Format each question as:
//   Q: [Question]
//   O1: [Option 1]
//   O2: [Option 2]
//   O3: [Option 3]
//   O4: [Option 4]
//   C: [Correct option - exactly as written above]
//   E: [Brief explanation]
//   D: [Difficulty: easy, medium, or hard]
  
//   Separate questions with "---"
  
//   Text:
//   ${text.substring(0, 15000)}`;

//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-2.5-flash-lite",
//       contents: prompt,
//     });

//     const generatedText = response.text;
    
//     const questions = [];
//     const questionBlocks = generatedText.split('---').filter(q => q.trim());
    
//     for (const block of questionBlocks) {
//       const lines = block.trim().split('\n');
//       let question = '', options = [], correctAnswer = '', explanation = '', difficulty = 'medium';
      
//       for (const line of lines) {
//         const trimmed = line.trim();
//         if (trimmed.startsWith('Q:')) {
//           question = trimmed.substring(2).trim();
//         } else if (trimmed.match(/^O\d:/)) {
//           options.push(trimmed.substring(3).trim());
//         } else if (trimmed.startsWith('C:')) {
//           correctAnswer = trimmed.substring(2).trim();
//         } else if (trimmed.startsWith('E:')) {
//           explanation = trimmed.substring(2).trim();
//         } else if (trimmed.startsWith('D:')) {
//           const diff = trimmed.substring(2).trim().toLowerCase();
//           if (['easy', 'medium', 'hard'].includes(diff)) {
//             difficulty = diff;
//           }
//         }
//       }
      
//       if (question && options.length === 4 && correctAnswer) {
//         questions.push({ question, options, correctAnswer, explanation, difficulty });
//       }
//     }
    
//     return questions.slice(0, numQuestions);
//   } catch (error) {
//     console.error('Gemini API error:', error);
//     throw new Error('Failed to generate quiz');
//   }
// };

// /**
//  * Generate document summary
//  * @param {string} text - Document text
//  * @returns {Promise<string>}
//  */
// export const generateSummary = async (text) => {
//   const prompt = `Provide a concise summary of the following text, highlighting the key concepts, main ideas, and important points. 
//   Keep the summary clear and structured.
  
//   Text:
//   ${text.substring(0, 20000)}`;

//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-2.5-flash-lite",
//       contents: prompt,
//     });
//     const generatedText = response.text;
//     return generatedText
//   } catch (error) {
//     console.error('Gemini API error:', error);
//     throw new Error('Failed to generate summary');
//   }
// };

// /**
//  * Chat with document context
//  * @param {string} question - User question
//  * @param {Array<Object>} chunks - Relevant document chunks
//  * @returns {Promise<string>}
//  */
// export const chatWithContext = async (question, chunks) => {
//   const context = chunks.map((c, i) => `[Chunk ${i + 1}]\n${c.content}`).join('\n\n');
  
//   const prompt = `Based on the following context from a document, Analyse the context and answer the user's question accurately and concisely according to the context.
//   If the answer is not in the context, say so.
  
//   Context:
//   ${context}
  
//   Question: ${question}
  
//   Answer:`;

//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-2.5-flash-lite",
//       contents: prompt,
//     });
//     const generatedText = response.text;
//     return generatedText
//   } catch (error) {
//     console.error('Gemini API error:', error);
//     throw new Error('Failed to process chat request');
//   }
// };

// /**
//  * Explain a specific concept
//  * @param {string} concept - Concept to explain
//  * @param {string} context - Relevant context
//  * @returns {Promise<string>}
//  */
// export const explainConcept = async (concept, context) => {
//   const prompt = `Explain the concept of "${concept}" based on the following context. 
//   Provide a clear, educational explanation that's easy to understand.
//   Include examples if relevant.
  
//   Context:
//   ${context.substring(0, 10000)}`;

//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-2.5-flash-lite",
//       contents: prompt,
//     });
//     const generatedText = response.text;
//     return generatedText
//   } catch (error) {
//     console.error('Gemini API error:', error);
//     throw new Error('Failed to explain concept');
//   }
// };

import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  console.error("FATAL ERROR: GEMINI_API_KEY is not set in the environment variables.");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * Your 10 rubric questions
 */
export const RUBRIC_QUESTIONS = [
  "What specific competitive advantage protects this company from competitors?",
  "Has revenue grown consistently over the past 5 years? What is the growth rate?",
  "Is the company profitable, and are profit margins stable or improving?",
  "Does the company generate consistent and growing free cash flow?",
  "Is the company’s debt level reasonable relative to earnings and cash flow?",
  "Can you clearly explain how the company makes money in simple terms?",
  "Is the company operating in a large and expanding market?",
  "Has management made good decisions with profits/capital allocation?",
  "Is the stock price reasonable relative to earnings, growth, and cash flow?",
  "What specific factors will drive growth over the next 5–10 years?"
];

/**
 * Helper: normalize chunks to plain strings.
 * Accepts:
 *  - ["text...", "text..."]
 *  - [{ content: "text..." }, { content: "text..." }]
 */
const normalizeChunkStrings = (chunks = []) => {
  return chunks
    .map((c) => (typeof c === "string" ? c : c?.content))
    .filter(Boolean);
};

/**
 * Ask ONE question using document chunks
 * @param {string} question
 * @param {Array<string>|Array<{content: string}>} chunks
 * @returns {Promise<string>}
 */
export const askDocumentQuestion = async (question, chunks) => {
  const chunkStrings = normalizeChunkStrings(chunks);
  const context = chunkStrings.map((t, i) => `[Chunk ${i + 1}]\n${t}`).join("\n\n");

  const prompt = `
You are answering using ONLY the provided document context.
If the answer is not in the context, say: "Not found in the document."

CONTEXT:
${context}

QUESTION:
${question}

Answer concisely:
`.trim();

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: prompt
    });

    return (response.text || "").trim();
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Failed to answer question from document");
  }
};

/**
 * Run ALL 10 rubric questions in one API call (recommended)
 * Returns structured JSON-like results you can render/save.
 *
 * @param {Array<string>|Array<{content: string}>} chunks
 * @returns {Promise<Array<{questionNumber: number, question: string, answer: string}>>}
 */
export const runRubricQuestions = async (chunks) => {
  const chunkStrings = normalizeChunkStrings(chunks);
  const context = chunkStrings.map((t, i) => `[Chunk ${i + 1}]\n${t}`).join("\n\n");

  const prompt = `
You are analyzing a company using ONLY the provided document context.

RULES:
- Use only facts from the context.
- If missing, answer: "Not found in the document."
- Keep each answer concise (2–6 sentences).
- Return VALID JSON ONLY. No extra commentary.

CONTEXT:
${context}

QUESTIONS:
${RUBRIC_QUESTIONS.map((q, i) => `${i + 1}. ${q}`).join("\n")}

Return JSON in exactly this shape:
{
  "answers": [
    { "questionNumber": 1, "question": "...", "answer": "..." }
  ]
}
`.trim();

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: prompt
    });

    const raw = (response.text || "").trim();

    // If Gemini ever wraps JSON with extra text, this will throw.
    // You can add a "safe JSON extract" helper if you run into that.
    const parsed = JSON.parse(raw);

    return parsed.answers || [];
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Failed to run rubric questions");
  }
};

/**
 * Optional: keep summary if you still want it
 */
export const generateSummary = async (text) => {
  const prompt = `Provide a concise summary of the following text, highlighting key concepts and important points.

Text:
${(text || "").substring(0, 20000)}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: prompt
    });
    return (response.text || "").trim();
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Failed to generate summary");
  }
};