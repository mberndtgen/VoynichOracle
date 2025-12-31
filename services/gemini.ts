
import { GoogleGenAI } from "@google/genai";
import { ImageSize, AspectRatio } from "../types";

export const generateVoynichImage = async (
  prompt: string,
  size: ImageSize = '1K',
  aspectRatio: AspectRatio = '3:4'
): Promise<string> => {
  // Create instance immediately before call to ensure latest key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio,
          imageSize: size
        }
      },
    });

    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("The Oracle remains silent. No image was returned.");
    }

    const parts = candidates[0].content.parts;
    for (const part of parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("The model returned text but no visual folio.");
  } catch (error: any) {
    const errorMessage = error?.message || "";
    console.error("Gemini API Error:", error);

    // Rule: Handle "Requested entity was not found" by triggering key reset
    if (errorMessage.includes("Requested entity was not found")) {
      throw new Error("API_KEY_ERROR");
    }

    // Specific check for billing/project tier issues
    if (
      errorMessage.toLowerCase().includes("billing") || 
      errorMessage.toLowerCase().includes("pay-as-you-go") ||
      errorMessage.toLowerCase().includes("quota") ||
      errorMessage.toLowerCase().includes("project")
    ) {
      throw new Error("BILLING_ERROR");
    }

    throw new Error(errorMessage || "An unknown mystical interference occurred.");
  }
};
