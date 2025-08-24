import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export async function generateResponse(prompt,length) {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: prompt,
    config:{
        temperature: 0.7,
        maxOutputTokens:length
    }
  });
  return response.text;
}
