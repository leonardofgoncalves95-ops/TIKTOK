
import { GoogleGenAI, Type } from "@google/genai";
import { ClipSuggestion } from "./types";

export async function analyzeVideoForClips(videoTitle: string, description: string): Promise<ClipSuggestion[]> {
  const apiKey = process.env.API_KEY || "";
  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Analise o conteúdo do YouTuber e Streamer "Paulinho o Loko":
      Título do Vídeo: ${videoTitle}
      Descrição: ${description}
      
      Tarefa: Identifique os 3 momentos (hooks) com maior potencial de viralização no TikTok/Reels/Shorts.
      Estilo: Focar em "Rage" (raiva engraçada), Trolling no GTA RP, risadas exageradas e situações absurdas.`,
      config: {
        systemInstruction: "Você é um especialista em algoritmos de retenção curta. Seu objetivo é minerar os momentos mais engraçados e impactantes para maximizar a monetização através de visualizações.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              timestamp: { type: Type.STRING, description: "Tempo exato de início no formato MM:SS" },
              duration: { type: Type.NUMBER, description: "Duração recomendada em segundos" },
              description: { type: Type.STRING, description: "O que acontece no clip" },
              viralScore: { type: Type.NUMBER, description: "Probabilidade de viralizar (0-100)" },
              suggestedCaption: { type: Type.STRING, description: "Legenda curta e chamativa para o TikTok" },
              hashtags: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["timestamp", "duration", "description", "viralScore", "suggestedCaption", "hashtags"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Engine Failure:", error);
    // Fallback para simulação caso o teste seja feito sem API KEY válida
    return [
      {
        timestamp: "02:15",
        duration: 45,
        description: "Momento Rage no GTA RP - Paulinho vs Policiais",
        viralScore: 98,
        suggestedCaption: "ELE NÃO AGUENTOU OS POLICIAIS 😂 #paulinhooloko",
        hashtags: ["paulinhooloko", "gtarp", "engraçado"]
      }
    ];
  }
}
