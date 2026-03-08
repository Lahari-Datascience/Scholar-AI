import { Type } from "@google/genai";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface StudyData {
  topic: string;
  explanation: string;
  summary: string;
  keyPoints: string[];
  quiz: QuizQuestion[];
  realWorldExample: string;
  id?: string;
  timestamp?: number;
  userNotes?: string;
}

export const studyDataSchema = {
  type: Type.OBJECT,
  properties: {
    topic: { type: Type.STRING },
    explanation: { type: Type.STRING },
    summary: { type: Type.STRING },
    keyPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 5 important key points"
    },
    quiz: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          correctAnswer: { type: Type.STRING },
          explanation: { type: Type.STRING }
        },
        required: ["question", "options", "correctAnswer", "explanation"]
      }
    },
    realWorldExample: { type: Type.STRING }
  },
  required: ["topic", "explanation", "summary", "keyPoints", "quiz", "realWorldExample"]
};
