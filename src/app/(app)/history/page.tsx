'use client';

import React, { useEffect, useState } from 'react';
import { storage } from '@/lib/storage';
import { DailyLog, UserProfile } from '@/lib/types';
import { EmptyState } from '@/components/ui/EmptyState';
import { History as HistoryIcon, TrendingUp, CalendarDays } from 'lucide-react';

export default function HistoryPage() {
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [summary, setSummary] = useState<string>('');
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const prof = storage.getUserProfile();
    setProfile(prof);

    const allLogs = storage.getAllLogs();
    
    // Convert Record<string, MealEntry[]> to DailyLog[] and sort by date descending
    const logsArray: DailyLog[] = Object.entries(allLogs)
      .map(([date, meals]) => ({
        date,
        totals: storage.computeTotals(meals),
        meals
      }))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    setLogs(logsArray);

    if (prof && logsArray.length > 0) {
      fetchWeeklySummary(logsArray.slice(0, 7), prof);
    }
  }, []);

  const fetchWeeklySummary = async (recentLogs: DailyLog[], p: UserProfile) => {
    setIsLoadingSummary(true);
    try {
      const res = await fetch('/api/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weekLogs: recentLogs, profile: p })
      });
      if (res.ok) {
        const data = await res.json();
        setSummary(data.summary);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoadingSummary(false);
    }
  };

  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
      
      <div>
        <h1 className="text-3xl font-display font-medium text-[var(--color-on-surface)] flex items-center gap-3">
          Insights & History
          <HistoryIcon className="w-6 h-6 text-[var(--color-primary)] opacity-80" />
        </h1>
        <p className="text-[var(--color-on-surface-variant)] mt-1">Review your past logs and see Gemini's overarching analysis of your diet.</p>
      </div>

      {logs.length > 0 ? (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Main List */}
          <div className="lg:col-span-7 space-y-6">
            {logs.map((log) => {
              const displayDate = new Date(log.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
              const calsPercent = profile ? Math.min(100, (log.totals.calories / profile.calorieGoal) * 100) : 0;
              const overTarget = profile ? log.totals.calories > profile.calorieGoal : false;

              return (
                <div key={log.date} className="bg-[var(--color-surface-container-lowest)] p-6 rounded-[24px] border border-[var(--color-outline-variant)] shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4 border-b border-[var(--color-outline-variant)] pb-4">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                       <CalendarDays className="w-5 h-5 text-[var(--color-tertiary)]" />
                       {displayDate}
                    </h3>
                    <div className="text-right">
                      <span className={`font-display font-medium text-xl ${overTarget ? 'text-[var(--color-error)]' : 'text-[var(--color-primary)]'}`}>
                        {log.totals.calories}
                      </span>
                      <span className="text-sm text-[var(--color-tertiary)] ml-1">kcal</span>
                    </div>
                  </div>

                  {/* Tiny progress bar */}
                  <div className="w-full h-1.5 bg-[var(--color-surface-container-high)] rounded-full overflow-hidden mb-6">
                    <div className={`h-full rounded-full ${overTarget ? 'bg-[var(--color-error)]' : 'bg-[var(--color-primary)]'}`} style={{ width: `${calsPercent}%` }} />
                  </div>

                  <div className="space-y-3">
                    {log.meals.map(m => (
                      <div key={m.id} className="flex justify-between items-center text-sm p-3 bg-[var(--color-surface)] rounded-xl">
                        <span className="font-medium text-[var(--color-on-surface-variant)] truncate w-48">{m.name}</span>
                        <div className="flex items-center gap-4">
                          <span className="text-[var(--color-tertiary)] uppercase text-[10px] tracking-wider font-bold">{m.mealType}</span>
                          <span className="font-medium bg-[var(--color-surface-container)] px-2 py-0.5 rounded-md">{m.calories}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              );
            })}
          </div>

          {/* Sticky Sidebar for AI Summary */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-gradient-to-tr from-[var(--color-surface-container-lowest)] to-[#fcfcf0] p-6 sm:p-8 rounded-[32px] border border-[var(--color-primary-fixed)] shadow-[0_8px_32px_rgba(61,104,70,0.06)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[var(--color-secondary-container)] blur-[80px] opacity-40 pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-[var(--color-primary-container)] flex items-center justify-center text-white">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h2 className="font-semibold text-lg uppercase tracking-wider text-[var(--color-on-surface)]">Weekly Synthesis</h2>
              </div>

              {isLoadingSummary ? (
                <div className="space-y-3 relative z-10 animate-pulse">
                  <div className="h-4 bg-[var(--color-surface-container-high)] rounded w-full"></div>
                  <div className="h-4 bg-[var(--color-surface-container-high)] rounded w-5/6"></div>
                  <div className="h-4 bg-[var(--color-surface-container-high)] rounded w-4/6"></div>
                </div>
              ) : summary ? (
                <p className="text-[var(--color-on-surface-variant)] leading-relaxed relative z-10 font-medium italic border-l-[3px] border-[var(--color-primary)] pl-4 py-2">
                  {summary}
                </p>
              ) : (
                <p className="text-[var(--color-tertiary)] text-sm relative z-10">Log meals for a few days to generate your first AI synthesis!</p>
              )}
            </div>
          </div>

        </div>
      ) : (
        <EmptyState 
          title="No history found"
          description="Your completed daily logs will appear here alongside a Gemini-powered weekly synthesis."
          icon={<HistoryIcon className="w-10 h-10" />}
          actionLabel="Log your first meal"
          onAction={() => window.location.href = '/log'}
        />
      )}

    </div>
  );
}
