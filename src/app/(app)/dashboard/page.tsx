'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { storage } from '@/lib/storage';
import { UserProfile, MealEntry, NutritionTotals } from '@/lib/types';
import { EmptyState } from '@/components/ui/EmptyState';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { MacroBadge } from '@/components/ui/MacroBadge';

export default function DashboardPage() {
  const { data: session } = useSession();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [meals, setMeals] = useState<MealEntry[]>([]);
  const [totals, setTotals] = useState<NutritionTotals>({ calories:0, protein:0, carbs:0, fat:0, fiber:0, sodium:0 });
  
  useEffect(() => {
    const prof = storage.getUserProfile();
    setProfile(prof);

    const todayDate = new Date().toISOString().split('T')[0];
    const todaysMeals = storage.getMealsForDate(todayDate);
    setMeals(todaysMeals);
    setTotals(storage.computeTotals(todaysMeals));
  }, []);

  if (!profile) return null; // Or a loading skeleton

  const remainingCals = Math.max(0, profile.calorieGoal - totals.calories);
  const progressPercent = Math.min(100, (totals.calories / profile.calorieGoal) * 100);

  const getDayGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-medium">
            {getDayGreeting()}, {profile.displayName.split(' ')[0]}!
          </h1>
          <p className="text-[var(--color-on-surface-variant)] mt-1">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <Link href="/log">
          <PrimaryButton className="shadow-sm">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Log Meal
          </PrimaryButton>
        </Link>
      </div>

      {/* Progress & Macros */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Calorie Ring */}
        <div className="md:col-span-5 bg-[var(--color-surface-container-lowest)] rounded-[24px] p-8 shadow-[var(--shadow-ambient)] flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary-fixed)] rounded-bl-full opacity-30 pointer-events-none" />
          
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-tertiary)] w-full text-left mb-6 relative z-10">
            Daily Calories
          </h2>

          <div className="relative w-48 h-48 flex items-center justify-center z-10">
            {/* Background circle */}
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle cx="96" cy="96" r="88" fill="none" stroke="var(--color-surface-container-high)" strokeWidth="12" />
              <circle cx="96" cy="96" r="88" fill="none" stroke="var(--color-primary)" strokeWidth="12" strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 88}`}
                strokeDashoffset={`${2 * Math.PI * 88 * (1 - progressPercent / 100)}`}
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="text-center">
              <div className="text-4xl font-display font-medium text-[var(--color-primary)]">
                {remainingCals}
              </div>
              <div className="text-sm text-[var(--color-tertiary)] mt-1 lowercase">kcal remaining</div>
            </div>
          </div>
          
          <div className="w-full flex justify-between mt-8 text-sm font-medium z-10 px-4">
            <div className="text-center">
              <div className="text-[var(--color-tertiary)]">Goal</div>
              <div>{profile.calorieGoal}</div>
            </div>
            <div className="text-center">
              <div className="text-[var(--color-tertiary)]">Eaten</div>
              <div>{totals.calories}</div>
            </div>
          </div>
        </div>

        {/* Macros Breakdown */}
        <div className="md:col-span-7 grid grid-rows-3 gap-4">
          <MacroCard type="Protein" eaten={totals.protein} goal={Math.round((profile.calorieGoal * 0.3)/4)} color="#85B7EB" />
          <MacroCard type="Carbs" eaten={totals.carbs} goal={Math.round((profile.calorieGoal * 0.4)/4)} color="#EF9F27" />
          <MacroCard type="Fat" eaten={totals.fat} goal={Math.round((profile.calorieGoal * 0.3)/9)} color="#F0997B" />
        </div>
      </div>

      {/* Today's Log */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Today's Log</h2>
          {meals.length > 0 && (
            <Link href="/history" className="text-sm font-medium text-[var(--color-primary)] hover:underline">
              View History
            </Link>
          )}
        </div>

        {meals.length === 0 ? (
          <EmptyState 
            title="No meals logged yet"
            description="You haven't logged any meals today. Let's start strong by adding your breakfast or your first snack!"
            actionLabel="Log a meal"
            onAction={() => window.location.href = '/log'}
          />
        ) : (
          <div className="space-y-4">
            {meals.map(meal => (
              <div key={meal.id} className="bg-[var(--color-surface-container-lowest)] p-5 rounded-[24px] shadow-[var(--shadow-ambient)] hover:scale-[1.01] hover:shadow-[0_8px_40px_rgba(26,28,26,0.06)] transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--color-tertiary)]">{meal.mealType}</span>
                    <span className="text-[10px] text-[var(--color-outline)]">&bull;</span>
                    <span className="text-[10px] text-[var(--color-tertiary)]">{new Date(meal.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                  </div>
                  <h4 className="font-medium text-lg">{meal.name}</h4>
                </div>
                
                <div className="flex items-center gap-3 sm:gap-6">
                  <div className="text-right">
                    <div className="font-display font-medium text-[var(--color-primary)] text-xl">{meal.calories} <span className="text-sm text-[var(--color-tertiary)]">kcal</span></div>
                  </div>
                  <div className="hidden sm:flex gap-1.5 border-l border-[var(--color-outline-variant)] pl-6">
                    <MacroBadge type="protein" value={meal.protein} />
                    <MacroBadge type="carbs" value={meal.carbs} />
                    <MacroBadge type="fat" value={meal.fat} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

function MacroCard({ type, eaten, goal, color }: { type: string, eaten: number, goal: number, color: string }) {
  const percent = Math.min(100, (eaten / goal) * 100) || 0;
  
  return (
    <div className="bg-[var(--color-surface-container-lowest)] p-5 rounded-[24px] shadow-[var(--shadow-ambient)] flex items-center gap-6">
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white relative overflow-hidden" style={{ backgroundColor: color + '20' }}>
        <div className="absolute bottom-0 left-0 right-0 transition-all duration-1000" style={{ height: `${percent}%`, backgroundColor: color }} />
        <span className="relative z-10 text-[var(--color-on-surface)] mix-blend-overlay">{type[0]}</span>
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex justify-between mb-2">
          <span className="font-semibold text-[var(--color-on-surface)]">{type}</span>
          <span className="text-sm"><span className="font-medium">{eaten}g</span> <span className="text-[var(--color-tertiary)]">/ {goal}g</span></span>
        </div>
        <div className="h-2 bg-[var(--color-surface-container-high)] rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${percent}%`, backgroundColor: color }} />
        </div>
      </div>
    </div>
  );
}
