export interface UserProfile {
  weight: number;
  height: number;
  age: number;
  gender: string;
  activityLevel: string;
  goal: string;
  calorieGoal: number;
  proteinGoal: number;
  fatGoal: number;
  carbsGoal: number;
  dietTags: string[];
}

export interface MealEntry {
  id: string;
  name: string;
  timestamp: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  ingredients: string[];
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
}

export interface DailyLog {
  date: string;
  meals: MealEntry[];
  totals: {
    calories: number;
    protein: number;
    fat: number;
    carbs: number;
  };
}

export interface GeminiSuggestion {
  id: string;
  name: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  matchScore: number;
  reason: string;
  recipe?: string;
}
