'use client';

import React, { useEffect, useState } from 'react';
import { storage } from '@/lib/storage';
import { UserProfile, MealEntry, NutritionTotals, GeminiSuggestion, GeminiInsight } from '@/lib/types';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { MacroBadge } from '@/components/ui/MacroBadge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Sparkles, Utensils, RefreshCw, AlertCircle, Info, CheckCircle2 } from 'lucide-react';

export default function SuggestionsPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [meals, setMeals] = useState<MealEntry[]>([]);
  const [totals, setTotals] = useState<NutritionTotals>({ calories:0, protein:0, carbs:0, fat:0, fiber:0, sodium:0 });
  
  const [hero, setHero] = useState<GeminiSuggestion | null>(null);
  const [alternatives, setAlternatives] = useState<GeminiSuggestion[]>([]);
  const [insight, setInsight] = useState<GeminiInsight | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSuggestions = async (p: UserProfile, m: MealEntry[], t: NutritionTotals) => {
    setIsLoading(true);
    try {
      const remainingCals = Math.max(0, p.calorieGoal - t.calories);
      const targetProtein = Math.round((p.calorieGoal * 0.3)/4) - t.protein;
      const targetCarbs = Math.round((p.calorieGoal * 0.4)/4) - t.carbs;
      const targetFat = Math.round((p.calorieGoal * 0.3)/9) - t.fat;

      const remainingMacros = {
        calories: remainingCals,
        protein: Math.max(0, targetProtein),
        carbs: Math.max(0, targetCarbs),
        fat: Math.max(0, targetFat),
        fiber: 0, sodium: 0
      };

      const res = await fetch('/api/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: p, todaysMeals: m, remainingMacros })
      });

      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      
      setHero(data.hero);
      setAlternatives(data.alternatives || []);
      setInsight(data.insight);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const prof = storage.getUserProfile();
    setProfile(prof);

    const todayDate = new Date().toISOString().split('T')[0];
    const todaysMeals = storage.getMealsForDate(todayDate);
    setMeals(todaysMeals);
    
    const dTotals = storage.computeTotals(todaysMeals);
    setTotals(dTotals);

    if (prof) {
      fetchSuggestions(prof, todaysMeals, dTotals);
    }
  }, []);

  if (!profile) return null;

  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-medium flex items-center gap-3">
            Meal Suggestions
            <Sparkles className="w-6 h-6 text-[var(--color-primary)]" />
          </h1>
          <p className="text-[var(--color-on-surface-variant)] mt-1 text-balance">
            Gemini has calculated your remaining macros and generated specific meal ideas to help you hit your goal perfectly.
          </p>
        </div>
        <button 
          onClick={() => fetchSuggestions(profile, meals, totals)}
          disabled={isLoading}
          className="w-10 h-10 rounded-full bg-[var(--color-surface-container)] flex items-center justify-center text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-high)] transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-64 gap-4">
          <div className="w-12 h-12 border-4 border-[var(--color-surface-container-high)] border-t-[var(--color-primary)] rounded-full animate-spin" />
          <p className="text-[var(--color-tertiary)] font-medium animate-pulse">Gemini is analyzing your daily intake...</p>
        </div>
      ) : (
        <>
          {/* Insight Alert */}
          {insight && (
            <div className={`p-4 rounded-2xl flex items-start gap-3 border ${
              insight.type === 'positive' ? 'bg-[var(--color-primary-fixed)] border-[var(--color-primary-container)] text-[var(--color-primary)]' :
              insight.type === 'warning' ? 'bg-[var(--color-error-container)] border-[#ffb4ab] text-[var(--color-error)]' :
              'bg-[var(--color-secondary-container)] border-[var(--color-secondary-fixed-dim)] text-[var(--color-secondary)]'
            }`}>
              <div className="mt-0.5">
                {insight.type === 'positive' && <CheckCircle2 className="w-5 h-5" />}
                {insight.type === 'warning' && <AlertCircle className="w-5 h-5" />}
                {insight.type === 'tip' && <Info className="w-5 h-5" />}
              </div>
              <div>
                <div className="font-bold text-sm uppercase tracking-wider mb-1">
                  NutriLog {insight.type.charAt(0).toUpperCase() + insight.type.slice(1)}
                </div>
                <p className="font-medium">{insight.text}</p>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-8">
            
            {/* Hero Suggestion */}
            {hero && (
              <div className="bg-gradient-to-br from-[var(--color-primary)] to-[#223d28] p-1 rounded-[32px] shadow-lg relative h-full">
                <div className="absolute top-0 right-8 px-4 py-1.5 bg-[var(--color-secondary-container)] text-[var(--color-secondary)] rounded-b-xl text-xs font-bold uppercase tracking-widest shadow-sm">
                  Top Match
                </div>
                <div className="bg-[var(--color-surface-container-lowest)] h-full w-full rounded-[28px] p-6 lg:p-8 flex flex-col">
                  
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-primary-fixed)] flex items-center justify-center text-[var(--color-primary)]">
                      <Utensils className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-display font-medium text-2xl text-[var(--color-on-surface)] leading-tight">{hero.name}</h2>
                      <p className="text-sm font-semibold uppercase text-[var(--color-tertiary)] tracking-wider mt-1">{hero.mealType}</p>
                    </div>
                  </div>

                  <p className="text-[var(--color-on-surface-variant)] mb-6 italic text-balance font-medium bg-[var(--color-surface-container)] p-4 rounded-2xl border-l-[3px] border-[var(--color-primary)]">
                    "{hero.rationale}"
                  </p>

                  <div className="mt-auto">
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-4xl font-display font-medium text-[var(--color-primary)]">{hero.calories}</span>
                      <span className="text-[var(--color-tertiary)] font-medium">kcal</span>
                    </div>

                    <div className="flex gap-2 mb-6">
                      <MacroBadge type="protein" value={hero.protein} />
                      <MacroBadge type="carbs" value={hero.carbs} />
                      <MacroBadge type="fat" value={hero.fat} />
                    </div>

                    <PrimaryButton fullWidth>Log This Meal</PrimaryButton>
                  </div>
                </div>
              </div>
            )}

            {/* Alternatives */}
            <div className="space-y-4">
              <h3 className="font-semibold text-[var(--color-on-surface)] uppercase text-sm tracking-wider mb-2 px-1">Other Excellent Options</h3>
              
              {alternatives.length > 0 ? alternatives.map((alt, idx) => (
                <div key={idx} className="bg-[var(--color-surface-container-lowest)] p-5 rounded-[24px] border border-[var(--color-outline-variant)] hover:border-[var(--color-primary-container)] hover:shadow-md transition-all group flex flex-col sm:flex-row gap-4 justify-between sm:items-center cursor-pointer">
                  <div className="flex-1">
                    <h4 className="font-medium text-lg leading-tight group-hover:text-[var(--color-primary)] transition-colors">{alt.name}</h4>
                    <p className="text-xs text-[var(--color-tertiary)] mt-1 line-clamp-1">{alt.rationale}</p>
                  </div>
                  
                  <div className="flex items-center gap-4 sm:border-l border-[var(--color-outline-variant)] sm:pl-4">
                    <div className="text-right">
                      <div className="font-display font-semibold text-lg text-[var(--color-primary)]">{alt.calories}</div>
                    </div>
                    <div className="flex gap-1 flex-wrap sm:flex-nowrap">
                      <MacroBadge type="protein" value={alt.protein} label="P" />
                      <MacroBadge type="carbs" value={alt.carbs} label="C" />
                      <MacroBadge type="fat" value={alt.fat} label="F" />
                    </div>
                  </div>
                </div>
              )) : (
                <EmptyState title="No Alternatives" description="Could not generate alternatives." />
              )}
            </div>

          </div>
        </>
      )}

    </div>
  );
}
