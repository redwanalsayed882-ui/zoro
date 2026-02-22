
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API using process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMarketingAdvice = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: "You are an expert marketing strategist for RizeWeb, a premium agency specializing in short-form video content (TikTok, Reels, Shorts). Your goal is to convince high-revenue businesses (>120k/year) to invest in professional video marketing. Be professional, concise, and persuasive. Use German by default as the website is in German.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Entschuldigung, ich habe gerade technische Schwierigkeiten. Bitte versuchen Sie es später erneut oder kontaktieren Sie unser Team direkt.";
  }
};
