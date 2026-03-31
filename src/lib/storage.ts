import { MealEntry, UserProfile, DailyLog } from './types';

const PROFILE_KEY = 'nutrilog_profile';
const MEALS_KEY = 'nutrilog_meals';

export const storage = {
  // Profiles
  saveUserProfile(profile: UserProfile) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  },
  
  getUserProfile(): UserProfile | null {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? JSON.parse(data) : null;
  },

  // Meals
  saveMeal(meal: MealEntry) {
    if (typeof window === 'undefined') return;
    
    // Group meals by YYYY-MM-DD
    const dateStr = new Date(meal.timestamp).toISOString().split('T')[0];
    const allLogs = this.getAllLogs();
    
    if (!allLogs[dateStr]) {
      allLogs[dateStr] = [];
    }
    allLogs[dateStr].push(meal);
    
    localStorage.setItem(MEALS_KEY, JSON.stringify(allLogs));
  },

  getMealsForDate(date: string): MealEntry[] {
    const allLogs = this.getAllLogs();
    return allLogs[date] || [];
  },

  getAllLogs(): Record<string, MealEntry[]> {
    if (typeof window === 'undefined') return {};
    const data = localStorage.getItem(MEALS_KEY);
    return data ? JSON.parse(data) : {};
  },

  // Utility to compute macros
  computeTotals(meals: MealEntry[]) {
    return meals.reduce((acc, meal) => ({
      calories: acc.calories + meal.calories,
      protein: acc.protein + meal.protein,
      fat: acc.fat + meal.fat,
      carbs: acc.carbs + meal.carbs,
    }), { calories: 0, protein: 0, fat: 0, carbs: 0 });
  }
};
