import { GoogleGenAI } from "@google/genai";
import { StudyData, studyDataSchema } from "../types";

const apiKey = process.env.GEMINI_API_KEY;

export async function generateStudyContent(topic: string): Promise<StudyData> {
  if (!apiKey) {
    throw new Error("Gemini API key is not configured.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: `You are an AI Study Assistant for college students. 
    Generate a comprehensive study guide for the topic: "${topic}".
    
    Follow these requirements:
    1. Explain the concept in very simple, beginner-friendly language.
    2. Provide a short, concise summary.
    3. List exactly 5 important key points.
    4. Generate 3 multiple-choice quiz questions with 4 options each, the correct answer, and a brief explanation for the answer.
    5. Give one clear real-world example related to the topic.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: studyDataSchema,
    },
  });

  const response = await model;
  const text = response.text;
  if (!text) {
    throw new Error("No content generated from AI.");
  }

  return JSON.parse(text) as StudyData;
}
