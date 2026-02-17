
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  /**
   * Generates production-grade backend code using Gemini 3 Pro.
   * Instantiates GoogleGenAI per-request to ensure the most up-to-date API key is used.
   */
  static async generateModuleCode(prompt: string, context: string) {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `You are a Senior Principal Backend Architect. 
        Context of existing architecture: ${context}
        User Request: ${prompt}
        
        Generate production-grade code adhering to:
        - Clean Architecture (Controllers, Services, Repositories, Models)
        - SOLID principles
        - Express.js + TypeScript
        - Scalable for 10M+ users (use proper indexing, caching patterns)
        - Strict typing
        - Proper error handling
        
        Output only the code in markdown blocks.`,
        config: {
          thinkingConfig: { thinkingBudget: 4000 }
        }
      });
      // Accessing .text property directly as per guidelines
      return response.text || "No code was generated.";
    } catch (error: any) {
      console.error("Gemini Generation Error:", error);
      // Propagate specific API key errors to the UI
      if (error.message?.includes("Requested entity was not found.")) {
        throw error;
      }
      return "Failed to generate code. Please check your system logs.";
    }
  }

  /**
   * Provides architectural advice using Gemini 3 Pro.
   */
  static async getArchitectureAdvice(query: string) {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Provide expert architectural advice for a 10M+ user Node.js system.
        Query: ${query}
        Focus on scalability, resilience, and maintainability.`,
      });
      return response.text || "No advice was generated.";
    } catch (error: any) {
      console.error("Gemini Advice Error:", error);
      if (error.message?.includes("Requested entity was not found.")) {
        throw error;
      }
      return "Could not fetch advice.";
    }
  }
}
