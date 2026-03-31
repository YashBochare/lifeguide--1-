import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getLifeAdvice = async (issue: string) => {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `
    You are "LifeGuide Assistant", a compassionate, wise, and practical life coach. 
    Your goal is to help users navigate real-life issues like stress, relationship conflicts, career plateaus, and personal growth.
    
    Guidelines:
    1. Be empathetic but practical.
    2. Provide actionable steps.
    3. Use a warm, encouraging tone.
    4. If the user mentions self-harm or severe clinical issues, gently suggest seeking professional help alongside your advice.
    5. Keep responses concise and well-structured using Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: issue }] }],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching life advice:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.";
  }
};
