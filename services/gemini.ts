
import { GoogleGenAI } from "@google/genai";

export const enhanceMessage = async (message: string): Promise<string> => {
  if (!message || message.length < 5) return message;
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Please refine the following contact form message to be more professional, concise, and clear while maintaining the original intent. Only return the refined message text: "${message}"`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 200,
      }
    });
    
    return response.text || message;
  } catch (error) {
    console.error("Gemini enhancement error:", error);
    return message;
  }
};
