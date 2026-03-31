'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { Chip } from '@/components/ui/Chip';
import { storage } from '@/lib/storage';
import { MealEntry } from '@/lib/types';

const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

export default function LogMealPage() {
  const router = useRouter();
  const [description, setDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [mealType, setMealType] = useState('Lunch');
  
  const [parsedData, setParsedData] = useState<Partial<MealEntry> | null>(null);

  const handleAnalyze = async () => {
    if (!description.trim()) return;
    setIsAnalyzing(true);
    
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description }),
      });
      
      if (!res.ok) throw new Error('Failed to analyze');
      const data = await res.json();
      
      setParsedData({
        name: description.split(' ').slice(0, 5).join(' ') + (description.split(' ').length > 5 ? '...' : ''), // Basic name derivation
        calories: data.calories,
        protein: data.protein,
        carbs: data.carbs,
        fat: data.fat,
        fiber: data.fiber || 0,
        sodium: data.sodium || 0,
      });
    } catch (err) {
      console.error(err);
      alert('Could not analyze. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSave = () => {
    if (!parsedData) return;
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    
    const meal: MealEntry = {
      id: crypto.randomUUID(),
      name: parsedData.name || 'Custom Meal',
      mealType,
      calories: parsedData.calories || 0,
      protein: parsedData.protein || 0,
      carbs: parsedData.carbs || 0,
      fat: parsedData.fat || 0,
      fiber: parsedData.fiber || 0,
      sodium: parsedData.sodium || 0,
      timestamp: now.getTime(),
      date: dateStr,
    };

    storage.addMeal(dateStr, meal);
    router.push('/dashboard');
  };

  const updateMacro = (field: keyof MealEntry, val: string) => {
    if (!parsedData) return;
    setParsedData({ ...parsedData, [field]: parseInt(val) || 0 });
  };

  return (
    <div className="p-6 lg:p-10 max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
      
      <div>
        <h1 className="text-3xl font-display font-medium text-[var(--color-on-surface)]">Log Meal</h1>
        <p className="text-[var(--color-on-surface-variant)] mt-1">
          Describe what you ate. Gemini AI will instantly extract the macros.
        </p>
      </div>

      <div className="bg-[var(--color-surface-container-lowest)] p-6 sm:p-8 rounded-[24px] shadow-[var(--shadow-ambient)] space-y-6 relative overflow-hidden">
        
        {/* Gemini Background Decoration */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-[var(--color-secondary-container)] blur-3xl opacity-20 pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex items-center gap-2 mb-2">
             <svg className="w-5 h-5 text-[var(--color-secondary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
             <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-secondary)]">Gemini AI Prompt</span>
          </div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. A bowl of oatmeal with a handful of blueberries and two boiled eggs..."
            className="w-full h-32 p-4 rounded-[16px] bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] focus:bg-[var(--color-surface-container-lowest)] focus:shadow-[var(--shadow-ambient)] placeholder:text-[var(--color-outline)] outline-none transition-all resize-none border border-transparent focus:border-[var(--color-outline-variant)]/20"
          />
          <PrimaryButton 
            onClick={handleAnalyze} 
            disabled={isAnalyzing || !description.trim()} 
            className="w-full sm:w-auto mt-2"
          >
            {isAnalyzing ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Extracting Macros...
              </span>
            ) : 'Analyze with Gemini AI'}
          </PrimaryButton>
        </div>

      </div>

      {parsedData && (
        <div className="bg-[var(--color-surface-container-lowest)] p-6 sm:p-8 rounded-[24px] shadow-[var(--shadow-ambient)] space-y-8 animate-in slide-in-from-bottom-8 duration-500">
          <div>
            <h3 className="font-semibold text-[var(--color-on-surface)] mb-4 uppercase text-xs tracking-wider">Review & Save</h3>
            
            <div className="mb-6 space-y-2">
              <label className="text-sm font-medium text-[var(--color-tertiary)]">Meal Name</label>
              <input 
                value={parsedData.name || ''} 
                onChange={(e) => setParsedData({...parsedData, name: e.target.value})}
                className="w-full h-12 px-4 rounded-[16px] bg-[var(--color-surface-container-low)] focus:bg-[var(--color-surface-container-lowest)] focus:shadow-[var(--shadow-ambient)] text-[var(--color-on-surface)] transition-all outline-none border border-transparent focus:border-[var(--color-outline-variant)]/20 font-medium"
              />
            </div>

            <div className="mb-6 space-y-3">
              <label className="text-sm font-medium text-[var(--color-on-surface-variant)]">Meal Type</label>
              <div className="flex gap-2 flex-wrap">
                {MEAL_TYPES.map(type => (
                  <Chip
                    key={type}
                    active={mealType === type}
                    onClick={() => setMealType(type)}
                  >
                    {type}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="mb-8 p-6 bg-[var(--color-surface-container)] rounded-2xl grid grid-cols-2 sm:grid-cols-4 gap-4">
               <div>
                  <label className="text-xs text-[var(--color-tertiary)] uppercase tracking-wider font-semibold">Calories</label>
                  <input type="number" value={parsedData.calories} onChange={(e) => updateMacro('calories', e.target.value)} className="w-full bg-transparent border-b border-[var(--color-outline-variant)] text-2xl font-display text-[var(--color-primary)] focus:outline-none focus:border-[var(--color-primary)] mt-1" />
               </div>
               <div>
                  <label className="text-xs text-[#2A5C91] uppercase tracking-wider font-semibold">Protein (g)</label>
                  <input type="number" value={parsedData.protein} onChange={(e) => updateMacro('protein', e.target.value)} className="w-full bg-transparent border-b border-[var(--color-outline-variant)] text-xl font-display focus:outline-none focus:border-[#2A5C91] mt-1" />
               </div>
               <div>
                  <label className="text-xs text-[#9E640B] uppercase tracking-wider font-semibold">Carbs (g)</label>
                  <input type="number" value={parsedData.carbs} onChange={(e) => updateMacro('carbs', e.target.value)} className="w-full bg-transparent border-b border-[var(--color-outline-variant)] text-xl font-display focus:outline-none focus:border-[#9E640B] mt-1" />
               </div>
               <div>
                  <label className="text-xs text-[#A14424] uppercase tracking-wider font-semibold">Fat (g)</label>
                  <input type="number" value={parsedData.fat} onChange={(e) => updateMacro('fat', e.target.value)} className="w-full bg-transparent border-b border-[var(--color-outline-variant)] text-xl font-display focus:outline-none focus:border-[#A14424] mt-1" />
               </div>
            </div>

            <div className="flex justify-end gap-3">
              <button onClick={() => setParsedData(null)} className="px-6 py-2.5 font-medium text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] rounded-[var(--radius-button)] transition-colors">
                Discard
              </button>
              <PrimaryButton onClick={handleSave}>
                Save to Journal
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
