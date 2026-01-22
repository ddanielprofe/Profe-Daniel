
import { GoogleGenAI, Type } from "@google/genai";
import { Vibe, WYRQuestion } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function generateWYR(vibe: Vibe): Promise<WYRQuestion> {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are a fun, creative middle school teacher who specializes in creating "Would You Rather" questions.
    Middle schoolers (ages 11-14) love questions that are either:
    - Silly: (e.g., have a tail vs lobster arms)
    - Gross but school-appropriate: (e.g., eat sand vs drink mud, burp when you smile vs fart when you laugh)
    - Philosophical/Deep: (e.g., live in space with pet vs island with best friend)
    - School related: (e.g., always have homework vs never have lunch)
    
    The questions MUST be school-appropriate (PG).
    Provide a "followUp" which is a funny comment or a probing question to keep the class discussion going.
  `;

  const prompt = `Generate a unique "Would You Rather" question with the vibe: ${vibe}.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          optionA: { type: Type.STRING, description: "The first choice" },
          optionB: { type: Type.STRING, description: "The second choice" },
          followUp: { type: Type.STRING, description: "A funny comment or follow-up question for discussion" },
          category: { type: Type.STRING, description: "The vibe of the question" }
        },
        required: ["optionA", "optionB", "followUp", "category"]
      }
    }
  });

  const data = JSON.parse(response.text || '{}');
  return {
    ...data,
    id: Math.random().toString(36).substr(2, 9)
  };
}
