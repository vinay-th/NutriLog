import { GoogleGenerativeAI, Schema, Type } from "@google/generative-ai";
import { NutritionTotals, GeminiSuggestion, GeminiInsight, UserProfile, MealEntry, DailyLog } from '@/lib/types';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const nutritionSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    calories: { type: Type.INTEGER },
    protein: { type: Type.INTEGER },
    carbs: { type: Type.INTEGER },
    fat: { type: Type.INTEGER },
    fiber: { type: Type.INTEGER },
    sodium: { type: Type.INTEGER },
  },
  required: ['calories', 'protein', 'carbs', 'fat', 'fiber', 'sodium'],
};

const suggestionsSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    hero: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        rationale: { type: Type.STRING },
        calories: { type: Type.INTEGER },
        protein: { type: Type.INTEGER },
        carbs: { type: Type.INTEGER },
        fat: { type: Type.INTEGER },
        mealType: { type: Type.STRING },
      },
      required: ['name', 'rationale', 'calories', 'protein', 'carbs', 'fat', 'mealType']
    },
    alternatives: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          rationale: { type: Type.STRING },
          calories: { type: Type.INTEGER },
          protein: { type: Type.INTEGER },
          carbs: { type: Type.INTEGER },
          fat: { type: Type.INTEGER },
          mealType: { type: Type.STRING },
        },
        required: ['name', 'rationale', 'calories', 'protein', 'carbs', 'fat', 'mealType']
      }
    },
    insight: {
      type: Type.OBJECT,
      properties: {
        text: { type: Type.STRING },
        type: { type: Type.STRING, enum: ['positive', 'warning', 'tip'] },
      },
      required: ['text', 'type']
    }
  },
  required: ['hero', 'alternatives', 'insight']
};

export async function analyzeNutrition(description: string): Promise<NutritionTotals> {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: nutritionSchema,
    }
  });

  const prompt = `Analyze this food describing and return the estimated nutritional values: "${description}". If vague, estimate average serving sizes.`;
  
  const result = await model.generateContent(prompt);
  const response = result.response;
  return JSON.parse(response.text());
}

export async function getSuggestions(profile: UserProfile, todaysMeals: MealEntry[], remainingMacros: NutritionTotals): Promise<{ hero: GeminiSuggestion, alternatives: GeminiSuggestion[], insight: GeminiInsight }> {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: suggestionsSchema,
    }
  });

  const prompt = `
You are an expert nutritionist. The user's goal is: ${profile.goal}. Dietary prefs: ${profile.dietaryPrefs.join(', ') || 'None'}.
They have ${remainingMacros.calories} calories remaining for today, needing ${remainingMacros.protein}g protein, ${remainingMacros.carbs}g carbs, and ${remainingMacros.fat}g fat.
Based on their eaten meals today: ${JSON.stringify(todaysMeals.map(m => m.name))}, provide:
1. A 'hero' meal suggestion that perfectly hits their remaining macros and supports their goal.
2. 3 'alternative' suggestions.
3. An 'insight' pointing out a positive habit, a warning, or a practical tip based on what they've eaten so far compared to their goals.
  `;

  const result = await model.generateContent(prompt);
  const response = result.response;
  return JSON.parse(response.text());
}

export async function getWeeklySummary(weekLogs: DailyLog[], profile: UserProfile): Promise<string> {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  const prompt = `
You are NutriLog's AI. Write a concise, energetic 3-sentence weekly summary for a user whose goal is ${profile.goal}.
Analyze these logs: ${JSON.stringify(weekLogs)}.
Highlight one great macro pattern and one actionable area to improve next week. Don't use markdown or headers, just a rich paragraph.
  `;

  const result = await model.generateContent(prompt);
  return result.response.text();
}
