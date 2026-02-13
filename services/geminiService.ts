
import { GoogleGenAI, Type } from "@google/genai";
import { SearchResult, Language } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const getLangName = (lang: Language) => {
  if (lang === 'hi') return 'Hindi';
  if (lang === 'mr') return 'Marathi';
  return 'English';
};

export const fetchIndianContext = async (query: string, lang: Language = 'en'): Promise<SearchResult> => {
  const ai = getAI();
  const langPrompt = `Respond strictly in ${getLangName(lang)}.`;
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `${langPrompt} Identify the Indian context in this query and provide up-to-date information: ${query}`,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const text = response.text || "No information found.";
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  
  const links = chunks
    .filter((chunk: any) => chunk.web)
    .map((chunk: any) => ({
      uri: chunk.web.uri,
      title: chunk.web.title,
    }));

  return { text, links };
};

export const fetchFarmContext = async (lang: Language = 'en'): Promise<SearchResult> => {
  return fetchIndianContext("Current Mandi crop prices in India, latest monsoon updates for different states, and farming news for today.", lang);
};

export const fetchSportContext = async (lang: Language = 'en'): Promise<SearchResult> => {
  return fetchIndianContext("Live scores of current cricket or football matches in India (IPL, ISL, or internationals), and top Indian sports news today.", lang);
};

export const fetchSummaryContext = async (lang: Language = 'en'): Promise<SearchResult> => {
  return fetchIndianContext("Top 5 main highlights of today's Indian and global news. Provide a concise summary of the most important events.", lang);
};

export const findIndianPlaces = async (query: string, lang: Language = 'en', lat?: number, lng?: number): Promise<any> => {
  const ai = getAI();
  const langPrompt = `Respond strictly in ${getLangName(lang)}.`;
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `${langPrompt} Suggest Indian landmarks, restaurants, or locations related to: ${query}`,
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: lat && lng ? {
        retrievalConfig: {
          latLng: { latitude: lat, longitude: lng }
        }
      } : undefined,
    },
  });

  const text = response.text || "No places found.";
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  
  const links = chunks
    .filter((chunk: any) => chunk.maps)
    .map((chunk: any) => ({
      uri: chunk.maps.uri,
      title: chunk.maps.title,
    }));

  return { text, links };
};

export const generateIndianImage = async (prompt: string): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `A high-quality artistic depiction of: ${prompt}. Infuse Indian cultural elements, vibrant colors, and authentic textures.` },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      },
    },
  });

  let imageUrl = '';
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  if (!imageUrl) throw new Error("Image generation failed");
  return imageUrl;
};

export const getIndianStats = async (topic: string, lang: Language = 'en'): Promise<any[]> => {
  const ai = getAI();
  const langPrompt = `Provide labels and names in ${getLangName(lang)}.`;
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `${langPrompt} Generate a JSON array of historical or comparative statistics related to '${topic}' in India. 
               Include only objects with 'name' (string) and 'value' (number) properties. 
               The data should be realistic and represent actual trends.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            value: { type: Type.NUMBER },
          },
          required: ["name", "value"]
        },
      },
    },
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    return [];
  }
};
