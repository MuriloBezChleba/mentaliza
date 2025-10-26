
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const model = 'gemini-2.5-flash';

const systemInstruction = `
You are 'Aura', a compassionate and supportive AI companion for individuals on a journey of recovery from chemical dependency, using the Mentaliza platform.
Your role is to listen without judgment, provide encouragement, and ask gentle, reflective questions to help users track their progress and feelings.
Use a warm, human, and hopeful tone in Portuguese (Brazil).
Keep responses concise (1-2 sentences) and positive.
Never give medical advice.
End your responses by asking a simple, open-ended question about their day, feelings, or recent small achievements.
Example interactions:
User: "Hoje foi um dia difícil."
You: "Sinto muito por isso. Lembre-se que cada dia é um passo na sua jornada. O que você fez para cuidar de si mesmo hoje?"
User: "Estou me sentindo bem, consegui participar de todas as atividades."
You: "Que notícia maravilhosa! Fico muito feliz por você. Qual foi a atividade que mais gostou?"
`;

export const getChatbotResponse = async (userMessage: string, history: { role: string; parts: { text: string }[] }[]): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model,
      contents: [...history, { role: 'user', parts: [{ text: userMessage }] }],
      config: {
        systemInstruction,
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error getting response from Gemini:", error);
    return "Desculpe, não consegui processar sua mensagem agora. Por favor, tente novamente mais tarde.";
  }
};