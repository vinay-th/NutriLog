export interface MealEntry {
  id: string;
  name: string;
  mealType: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
  timestamp: number;
  date: string;
}

export interface UserProfile {
  userId: string;
  displayName: string;
  photoURL: string;
  goal: string;
  stats: {
    age?: number;
    sex?: string;
    height?: number;
    weight?: number;
  };
  dietaryPrefs: string[];
  calorieGoal: number;
  onboardingDone: boolean;
}

export interface GeminiSuggestion {
  name: string;
  rationale: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  mealType: string;
}

export interface GeminiInsight {
  text: string;
  type: 'positive' | 'warning' | 'tip';
}

export interface CalendarReminder {
  id: string;
  mealType: string;
  time: string;
  repeat: string;
  note: string;
  googleEventId?: string;
}

export interface DailyLog {
  date: string;
  meals: MealEntry[];
}

export interface NutritionTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
}

export interface HistoryStats {
  daysLogged: number;
  avgCalories: number;
  streak: number;
  proteinGoalMet: number;
}
