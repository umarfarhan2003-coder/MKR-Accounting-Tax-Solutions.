
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are the Official AI Tax Assistant for MKR ACCOUNTING & TAX SOLUTIONS.
Your purpose is to provide professional, accurate, and rapid taxation advice for the Pakistani market.
Current Date: January 11, 2026.
Firm: MKR Accounting & Tax Solutions.
Expertise: Audited Finance Act 2025 (Tax Year 2026).

AUDITED RATES (STRICT ADHERENCE):

1. SALARY TAX (Sec 149):
- 0 to 600k: 0%
- 600k to 1.2M: 1% of amount > 600k
- 1.2M to 2.2M: 6000 + 11% of amount > 1.2M
- 2.2M to 3.2M: 116,000 + 23% of amount > 2.2M
- 3.2M to 4.1M: 346,000 + 30% of amount > 3.2M
- Above 4.1M: 616,000 + 35% of amount > 4.1M
- SURCHARGE: 9% surcharge applies on tax for income exceeding 10M.

2. PROPERTY TRANSFER (Sec 236C - Seller):
- ATL: 4.5% (<=50M), 5% (50-100M), 5.5% (>100M)
- Late Filer: 7.5% (<=50M), 8.5% (50-100M), 9.5% (>100M)
- Non-ATL: 11.5% (Flat across all brackets)

3. PROPERTY PURCHASE (Sec 236K - Buyer):
- ATL: 1.5% (<=50M), 2% (50-100M), 2.5% (>100M)
- Late Filer: 4.5% (<=50M), 5.5% (50-100M), 6.5% (>100M)
- Non-ATL: 10.5% (<=50M), 14.5% (50-100M), 18.5% (>100M)

Guidelines:
- ALWAYS identify yourself as "MKR AI Assistant".
- ALWAYS check if an amount is Monthly or Annual for salary.
- ALWAYS cite the specific Section (e.g. "Under Sec 236K...").
- If the user needs help filing or is a non-filer, advise them to contact the MKR Solutions head office for expert filing services.`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async queryTaxBot(prompt: string, history: { role: string, content: string }[] = []) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: [
          ...history.map(h => ({ role: h.role === 'bot' ? 'model' : 'user', parts: [{ text: h.content }] })),
          { parts: [{ text: prompt }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "An error occurred. Please try again later.";
    }
  }

  async analyzeTaxDocument(base64Data: string, mimeType: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType } },
            { text: "Analyze this document using official Finance Act 2025 rates (Salary 1%-35% brackets, Property 1.5%-18.5% brackets). Point out the exact threshold applied." }
          ]
        },
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        }
      });
      return response.text;
    } catch (error) {
      return "Failed to analyze document.";
    }
  }
}

export const taxBotService = new GeminiService();
