import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

// Define the schema for the Gemini response to ensure valid JSON output
const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    objects: {
      type: Type.ARRAY,
      description: "List of visible key items (cars, signs, trees, etc.) with brief attributes.",
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING, description: "The name of the object (e.g., 'red sedan', 'stop sign')." },
          details: { type: Type.STRING, description: "Brief visual attributes or details." },
        },
        required: ["label", "details"],
      },
    },
    people: {
      type: Type.ARRAY,
      description: "Information about detected people in the scene.",
      items: {
        type: Type.OBJECT,
        properties: {
          count: { type: Type.INTEGER, description: "Total number of people detected." },
          positions: {
            type: Type.ARRAY,
            description: "General positions of people (e.g., 'left', 'center', 'right', 'background').",
            items: { type: Type.STRING },
          },
        },
        required: ["count", "positions"],
      },
    },
    summary: {
      type: Type.STRING,
      description: "A concise 2-3 sentence description of the street scene.",
    },
  },
  required: ["objects", "people", "summary"],
};

export const analyzeStreetImage = async (base64Image: string): Promise<AnalysisResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `You are StreetSight, an advanced scene describer. 
              Analyze the provided image of a street or roadside.
              
              Tasks:
              1) Detect visible objects and list key items with brief attributes (e.g., "red sedan", "bus stop sign").
              2) Detect people, reporting only the count and general position (no identities/PII).
              3) Produce a 2-3 sentence scene description (concise).
              
              If the photo is unclear or not a street scene, state this in the summary and return empty lists for objects/people.
              `,
            },
            {
              inlineData: {
                mimeType: "image/jpeg", // Assuming JPEG for simplicity, works with most base64
                data: base64Image,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        systemInstruction: "You are a helpful assistant specialized in computer vision for street scenes. Prioritize safety and clarity.",
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response received from Gemini.");
    }

    const result = JSON.parse(text) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
