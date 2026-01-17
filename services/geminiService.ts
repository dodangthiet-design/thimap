
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function chatWithAssistant(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are THIMAP AI, a world-class legal and digital legacy assistant. Provide professional, empathetic, and accurate advice on estate planning, digital assets, and inheritance laws in Vietnam. Keep responses concise and use a luxury professional tone.",
      }
    });
    return response.text || "Xin lỗi, tôi gặp sự cố khi xử lý yêu cầu.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Đã xảy ra lỗi kết nối với hệ thống AI.";
  }
}
