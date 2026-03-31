import { MealEntry, UserProfile, CalendarReminder, DailyLog, NutritionTotals } from './types';

// Constants for keys
const PROFILE_KEY = 'nutrilog_profile';
const MEAL_LOG_PREFIX = 'nutrilog_log_';
const REMINDERS_KEY = 'nutrilog_reminders';

export const storage = {
  // Meals
  getMealsForDate(date: string): MealEntry[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(`${MEAL_LOG_PREFIX}${date}`);
    return data ? JSON.parse(data) : [];
  },
  
  addMeal(date: string, meal: MealEntry): void {
    const meals = this.getMealsForDate(date);
    meals.push(meal);
    localStorage.setItem(`${MEAL_LOG_PREFIX}${date}`, JSON.stringify(meals));
  },
  
  updateMeal(date: string, meal: MealEntry): void {
    const meals = this.getMealsForDate(date);
    const index = meals.findIndex(m => m.id === meal.id);
    if (index !== -1) {
      meals[index] = meal;
      localStorage.setItem(`${MEAL_LOG_PREFIX}${date}`, JSON.stringify(meals));
    }
  },
  
  deleteMeal(date: string, mealId: string): void {
    const meals = this.getMealsForDate(date);
    const filtered = meals.filter(m => m.id !== mealId);
    localStorage.setItem(`${MEAL_LOG_PREFIX}${date}`, JSON.stringify(filtered));
  },

  // User Profile
  getUserProfile(): UserProfile | null {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? JSON.parse(data) : null;
  },
  
  saveUserProfile(profile: UserProfile): void {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  },

  // Reminders
  getReminders(): CalendarReminder[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(REMINDERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveReminders(reminders: CalendarReminder[]): void {
    localStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
  },

  // Aggregations
  getWeekLogs(): DailyLog[] {
    const logs: DailyLog[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      logs.push({ date: dateStr, meals: this.getMealsForDate(dateStr) });
    }
    return logs.reverse();
  },

  computeTotals(meals: MealEntry[]): NutritionTotals {
    return meals.reduce(
      (acc, meal) => {
        acc.calories += meal.calories || 0;
        acc.protein += meal.protein || 0;
        acc.carbs += meal.carbs || 0;
        acc.fat += meal.fat || 0;
        acc.fiber += meal.fiber || 0;
        acc.sodium += meal.sodium || 0;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sodium: 0 }
    );
  }
};
