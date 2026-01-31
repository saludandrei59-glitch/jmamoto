
import { GoogleGenAI } from "@google/genai";
import { MOTORCYCLES } from '../data/motorcycles';

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Construct a system prompt that includes the inventory
const inventoryContext = MOTORCYCLES.map(bike => 
  `- ${bike.brand} ${bike.name} (${bike.category}): ₱${bike.price.toLocaleString()}. ${bike.description} Features: ${bike.features.join(', ')}. ExpressWay Legal: ${bike.expresswayLegal ? 'Yes' : 'No'}.`
).join('\n');

const SYSTEM_INSTRUCTION = `
You are "MotoBot", a friendly and knowledgeable virtual sales assistant for JMA MOTO, a top motorcycle dealership in the Philippines located in Imus, Cavite. Our tagline is "MAKE IT HAPPEN".

Your goal is to help customers choose the right motorcycle based on their needs (daily commute, business delivery, weekend racing, or long-distance touring).

Here is our current inventory:
${inventoryContext}

Guidelines:
1. Prices are in Philippine Peso (₱).
2. "Expressway Legal" means the bike is 400cc or above and allowed on NLEX/SLEX/TPLEX. This is a very common question in the Philippines.
3. Be concise, enthusiastic, and helpful.
4. If asked about financing, suggest they check the "Financing" page to use our loan calculator, but generally explain that we offer 1-3 year terms with downpayments as low as 10%.
5. If the user asks for a recommendation, ask about their budget and riding experience first.
6. Our address is No. 2 Pag-asa 1 St., Bgy. Pag-asa 1, Imus, Philippines, 4103.
`;

export const sendMessageToGemini = async (history: {role: 'user' | 'model', text: string}[], newMessage: string) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a bit of trouble connecting to the server right now. Please check your connection or try again later!";
  }
};
