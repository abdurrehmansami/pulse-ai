import { GoogleGenAI, Type } from "@google/genai";
import { SalesData } from "./data-parser";

const apiKey = process.env.AI_API_KEY || process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export interface BusinessInsights {
  summary: string;
  kpis: {
    label: string;
    value: string;
    trend: "up" | "down" | "neutral";
  }[];
  criticalWarning: string;
}

export async function getBusinessInsights(data: SalesData[]): Promise<BusinessInsights> {
  const dataString = JSON.stringify(data.slice(0, 50)); // Truncate for prompt
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following business sales/expense data and provide insights:
    ${dataString}
    
    Provide the response in JSON format matching this schema:
    {
      "summary": "3-sentence executive summary",
      "kpis": [
        {"label": "KPI Name", "value": "Value", "trend": "up|down|neutral"}
      ],
      "criticalWarning": "One critical business warning"
    }`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          kpis: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                value: { type: Type.STRING },
                trend: { type: Type.STRING, enum: ["up", "down", "neutral"] }
              },
              required: ["label", "value", "trend"]
            }
          },
          criticalWarning: { type: Type.STRING }
        },
        required: ["summary", "kpis", "criticalWarning"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}

export async function chatWithData(data: SalesData[], message: string, history: any[] = []) {
  const dataString = JSON.stringify(data.slice(0, 100));
  
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: `You are Pulse AI, a senior business consultant. You have access to the user's business data: ${dataString}. 
      Answer questions concisely and provide actionable advice based on the data.`,
    },
  });

  const response = await chat.sendMessage({ message });
  return response.text;
}
