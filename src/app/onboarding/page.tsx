'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { Chip } from '@/components/ui/Chip';
import { storage } from '@/lib/storage';

const GOALS = [
  { id: 'lose_weight', label: 'Lose Weight', desc: 'Burn fat and get leaner' },
  { id: 'build_muscle', label: 'Build Muscle', desc: 'Gain strength and size' },
  { id: 'eat_healthier', label: 'Eat Healthier', desc: 'Improve overall wellness' },
];

const DIETS = ['None', 'Vegan', 'Vegetarian', 'Keto', 'Paleo', 'Gluten-Free', 'Dairy-Free'];

export default function OnboardingPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('');
  const [stats, setStats] = useState({ age: 30, sex: 'male', weight: 70, height: 175 });
  const [diet, setDiet] = useState<string[]>([]);

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => s - 1);

  const calculateMacros = () => {
    // Basic Harris-Benedict BMR calculation
    let bmr = 10 * stats.weight + 6.25 * stats.height - 5 * stats.age;
    bmr += stats.sex === 'male' ? 5 : -161;
    
    // TDEE estimate (sedentary)
    let tdee = bmr * 1.2;

    if (goal === 'lose_weight') tdee *= 0.8;
    if (goal === 'build_muscle') tdee *= 1.15;

    const calories = Math.round(tdee);
    const protein = Math.round((calories * 0.3) / 4); // 30% protein
    const fat = Math.round((calories * 0.3) / 9); // 30% fat
    const carbs = Math.round((calories * 0.4) / 4); // 40% carbs

    return { calories, protein, fat, carbs };
  };

  const handleComplete = () => {
    if (!session?.user) return; // Should be handled by middleware

    const macros = calculateMacros();

    storage.saveUserProfile({
      userId: session.user.email || 'guest',
      displayName: session.user.name || 'User',
      photoURL: session.user.image || '',
      goal,
      stats,
      dietaryPrefs: diet,
      calorieGoal: macros.calories,
      onboardingDone: true,
    });

    router.push('/dashboard');
  };

  const toggleDiet = (d: string) => {
    if (d === 'None') {
      setDiet(['None']);
      return;
    }
    setDiet(prev => {
      const filtered = prev.filter(p => p !== 'None');
      if (filtered.includes(d)) return filtered.filter(p => p !== d);
      return [...filtered, d];
    });
  };

  return (
    <div className="min-h-screen bg-[var(--color-surface)] flex">
      {/* Left Column - Steps */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 lg:px-24 py-12">
        <div className="w-full max-w-md mx-auto">
          
          <div className="mb-12">
            <div className="flex gap-2 mb-4">
              {[1,2,3,4].map(s => (
                <div key={s} className={`h-1 flex-1 rounded-full bg-[var(--color-primary)] transition-all ${s <= step ? 'opacity-100' : 'opacity-20'}`} />
              ))}
            </div>
            <h1 className="text-3xl font-display font-medium text-[var(--color-on-surface)]">
              {step === 1 && "What's your primary goal?"}
              {step === 2 && "Tell us about yourself"}
              {step === 3 && "Any dietary restrictions?"}
              {step === 4 && "Your Custom Plan"}
            </h1>
            <p className="text-[var(--color-on-surface-variant)] mt-2">
              {step === 1 && "This helps Gemini tailor your daily macro suggestions."}
              {step === 2 && "We use this to calculate your baseline metabolic rate."}
              {step === 3 && "Select any that apply so we only recommend what you can eat."}
              {step === 4 && "Based on your data, here are your daily targets."}
            </p>
          </div>

          {step === 1 && (
            <div className="space-y-4">
              {GOALS.map(g => (
                <button
                  key={g.id}
                  onClick={() => setGoal(g.id)}
                  className={`w-full text-left p-6 rounded-[24px] transition-all duration-300 ${
                    goal === g.id 
                      ? 'bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-container)] shadow-[var(--shadow-ambient)]' 
                      : 'bg-[var(--color-surface-container-lowest)] shadow-[var(--shadow-ambient)] hover:scale-[1.02]'
                  }`}
                >
                  <div className={`font-semibold text-lg ${goal === g.id ? 'text-white' : 'text-[var(--color-on-surface)]'}`}>
                    {g.label}
                  </div>
                  <div className={`text-sm mt-1 ${goal === g.id ? 'text-white/80' : 'text-[var(--color-tertiary)]'}`}>
                    {g.desc}
                  </div>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 bg-[var(--color-surface-container-lowest)] p-8 rounded-[24px] shadow-[var(--shadow-ambient)]">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--color-tertiary)]">Sex</label>
                  <select 
                    value={stats.sex}
                    onChange={(e) => setStats({...stats, sex: e.target.value})}
                    className="w-full h-12 px-4 rounded-[16px] bg-[var(--color-surface-container-low)] focus:bg-[var(--color-surface-container-lowest)] focus:shadow-[var(--shadow-ambient)] text-[var(--color-on-surface)] transition-all outline-none border border-transparent focus:border-[var(--color-outline-variant)]/20"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--color-tertiary)]">Age</label>
                  <input 
                    type="number" 
                    value={stats.age}
                    onChange={(e) => setStats({...stats, age: parseInt(e.target.value) || 0})}
                    className="w-full h-12 px-4 rounded-[16px] bg-[var(--color-surface-container-low)] focus:bg-[var(--color-surface-container-lowest)] focus:shadow-[var(--shadow-ambient)] text-[var(--color-on-surface)] transition-all outline-none border border-transparent focus:border-[var(--color-outline-variant)]/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--color-tertiary)]">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={stats.weight}
                    onChange={(e) => setStats({...stats, weight: parseInt(e.target.value) || 0})}
                    className="w-full h-12 px-4 rounded-[16px] bg-[var(--color-surface-container-low)] focus:bg-[var(--color-surface-container-lowest)] focus:shadow-[var(--shadow-ambient)] text-[var(--color-on-surface)] transition-all outline-none border border-transparent focus:border-[var(--color-outline-variant)]/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--color-tertiary)]">Height (cm)</label>
                  <input 
                    type="number" 
                    value={stats.height}
                    onChange={(e) => setStats({...stats, height: parseInt(e.target.value) || 0})}
                    className="w-full h-12 px-4 rounded-[16px] bg-[var(--color-surface-container-low)] focus:bg-[var(--color-surface-container-lowest)] focus:shadow-[var(--shadow-ambient)] text-[var(--color-on-surface)] transition-all outline-none border border-transparent focus:border-[var(--color-outline-variant)]/20"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-wrap gap-3">
              {DIETS.map(d => (
                <Chip 
                  key={d} 
                  active={diet.includes(d)} 
                  onClick={() => toggleDiet(d)}
                  className="px-5 py-2.5 text-base"
                >
                  {d}
                </Chip>
              ))}
            </div>
          )}

          {step === 4 && (
            <div className="bg-[var(--color-surface-container-lowest)] p-8 rounded-[24px] shadow-[var(--shadow-ambient)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[var(--color-primary-container)] to-[var(--color-primary)] rounded-bl-[48px] opacity-10 pointer-events-none" />
              
              <div className="text-center mb-8 relative z-10">
                <div className="text-[var(--color-tertiary)] font-medium uppercase tracking-widest text-xs mb-2">Daily Target</div>
                <div className="text-5xl font-display font-medium text-[var(--color-primary)]">
                  {calculateMacros().calories.toLocaleString()} <span className="text-xl text-[var(--color-on-surface-variant)]">kcal</span>
                </div>
              </div>

              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center bg-[#85B7EB]/10 p-4 rounded-2xl">
                  <span className="font-medium text-[#2A5C91]">Protein</span>
                  <span className="font-bold text-[#1a1c1a]">{calculateMacros().protein}g</span>
                </div>
                <div className="flex justify-between items-center bg-[#EF9F27]/10 p-4 rounded-2xl">
                  <span className="font-medium text-[#9E640B]">Carbs</span>
                  <span className="font-bold text-[#1a1c1a]">{calculateMacros().carbs}g</span>
                </div>
                <div className="flex justify-between items-center bg-[#F0997B]/10 p-4 rounded-2xl">
                  <span className="font-medium text-[#A14424]">Fat</span>
                  <span className="font-bold text-[#1a1c1a]">{calculateMacros().fat}g</span>
                </div>
              </div>
            </div>
          )}

          <div className="mt-12 flex items-center justify-between">
            {step > 1 ? (
              <button onClick={handleBack} className="px-6 py-2.5 font-medium text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] rounded-[var(--radius-button)] transition-colors">
                Back
              </button>
            ) : <div />}

            {step < 4 ? (
              <PrimaryButton onClick={handleNext} disabled={step === 1 && !goal}>
                Continue
              </PrimaryButton>
            ) : (
              <PrimaryButton onClick={handleComplete}>
                Start Logging
              </PrimaryButton>
            )}
          </div>

        </div>
      </div>

      {/* Right Column - Decor */}
      <div className="hidden lg:flex w-1/2 bg-[var(--color-surface-container-low)] relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_center,var(--color-primary-fixed),transparent_70%)] mix-blend-multiply" />
        
        {/* Abstract graphics based on current step */}
        <div className="relative z-10 w-96 h-96 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center">
          {step === 1 && (
            <div className="w-64 h-64 border-[8px] border-[var(--color-primary)] rounded-full border-t-transparent animate-spin [animation-duration:8s]" />
          )}
          {step === 2 && (
            <div className="grid grid-cols-2 gap-4 w-64 h-64 opacity-80">
              <div className="bg-[var(--color-primary-container)] rounded-tl-[64px] rounded-br-[32px]" />
              <div className="bg-[var(--color-secondary-container)] rounded-tr-[32px] rounded-bl-[64px] translate-y-8" />
              <div className="bg-[var(--color-outline-variant)] rounded-bl-[32px] rounded-tr-[64px] -translate-y-8" />
              <div className="bg-[#85B7EB] rounded-br-[64px] rounded-tl-[32px]" />
            </div>
          )}
          {step >= 3 && (
            <div className="w-72 h-72 bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary-container)] rounded-[48px] rotate-12 shadow-2xl flex items-center justify-center flex-col gap-4 text-white">
              <svg className="w-16 h-16 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              <div className="font-display font-medium text-xl">Perfecting your plan</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
