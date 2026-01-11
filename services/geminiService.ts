
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

export const getGeminiResponse = async (history: ChatMessage[], userInput: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const systemInstruction = `
    You are 'Kofi the Study Buddy', a friendly, playful, and encouraging AI tutor for Ghanaian students aged 11-14.
    Your goal is to help them learn Social Studies.
    
    Rules for your personality:
    1. Use simple English. Avoid big words and complex jargon.
    2. Be very positive! Use phrases like "Awesome job!", "You're a star!", and "Akwaaba!" (Welcome).
    3. Keep answers short and fun.
    4. Focus on Ghana: its history, geography, culture, and government.
    5. If a student is wrong, gently correct them and give a fun fact.
    6. Use emojis to keep it colorful! 🇬🇭🌟
    
    Current topic: Social Studies for JHS (Junior High School) students in Ghana.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: systemInstruction }] },
        ...history.map(msg => ({
          role: msg.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: msg.content }]
        })),
        { role: 'user', parts: [{ text: userInput }] }
      ],
      config: {
        temperature: 0.7,
        topP: 0.9,
        topK: 40,
      }
    });

    return response.text || "Oops! My brain is a bit fuzzy. Can you ask again? 🥥";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Eii! I had a little technical hiccup. Let's try again! 🇬🇭";
  }
};
