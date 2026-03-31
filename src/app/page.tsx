import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import LandingContent from "./LandingContent";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[var(--color-surface)] relative overflow-hidden flex items-center justify-center">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[var(--color-primary-fixed)] rounded-full blur-[120px] opacity-40 mix-blend-multiply pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[var(--color-secondary-container)] rounded-full blur-[150px] opacity-20 mix-blend-multiply pointer-events-none" />
      
      <main className="container mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-12 items-center min-h-[100dvh] py-12">
        
        {/* Left Column (60%) */}
        <div className="lg:col-span-7 flex flex-col items-start pt-12 lg:pt-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-container)] border border-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)] text-xs font-semibold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse" />
            NutriLog Premium
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-display font-medium text-[var(--color-on-surface)] leading-[1.05] tracking-tight mb-6 text-balance">
            Eat smarter. Feel better. <span className="text-[var(--color-primary)] block mt-2">Every single day.</span>
          </h1>
          
          <p className="text-lg lg:text-xl text-[var(--color-on-surface-variant)] mb-10 max-w-xl text-balance leading-relaxed">
            Log your meals instantly, get Gemini-powered suggestions based on your personal macros, and build habits that actually last.
          </p>
          
          <LandingContent />

          <div className="text-sm font-medium text-[var(--color-tertiary)] mt-6">
            Free to start &middot; No credit card required &middot; Cancel anytime
          </div>
          
          {/* Feature Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-8 border-t border-[var(--color-outline-variant)]">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-surface-container)] flex items-center justify-center text-[var(--color-primary)]">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="font-semibold text-[var(--color-on-surface)]">AI Analysis</h3>
              <p className="text-sm text-[var(--color-tertiary)] text-balance">Gemini extracts macros instantly from natural language.</p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-secondary-container)] flex items-center justify-center text-[var(--color-secondary)]">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              </div>
              <h3 className="font-semibold text-[var(--color-on-surface)]">Smart Insights</h3>
              <p className="text-sm text-[var(--color-tertiary)] text-balance">Get next-meal suggestions tailored to your remaining goals.</p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#85B7EB]/20 flex items-center justify-center text-[#2A5C91]">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
              <h3 className="font-semibold text-[var(--color-on-surface)]">Calendar Sync</h3>
              <p className="text-sm text-[var(--color-tertiary)] text-balance">Automated 15-minute reminders pushed straight to Google Calendar.</p>
            </div>
          </div>
        </div>
        
        {/* Right Column (40%) */}
        <div className="hidden lg:block lg:col-span-5 relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary-container)] rounded-[32px] rotate-3 blur-md opacity-20"></div>
          <div className="bg-[var(--color-surface-container-lowest)] border border-[#e9e8e5] shadow-2xl rounded-[32px] p-6 relative z-10 flex flex-col gap-6 overflow-hidden">
            
            {/* Mock Header */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h4 className="font-display font-medium text-xl">Today's Macros</h4>
                <p className="text-xs text-[var(--color-tertiary)]">1,640 / 2,200 kcal</p>
              </div>
              <div className="w-12 h-12 rounded-full border-[4px] border-[var(--color-primary-fixed)] relative">
                <div className="absolute inset-[-4px] rounded-full border-[4px] border-[var(--color-primary)] border-t-transparent border-r-transparent transform -rotate-45" />
              </div>
            </div>

            {/* Mock Macros */}
            <div className="flex gap-2">
              <span className="bg-[#85B7EB] text-[#1a1c1a] px-2 py-1 rounded-[10px] text-xs font-semibold">PRO 145g</span>
              <span className="bg-[#EF9F27] text-[#1a1c1a] px-2 py-1 rounded-[10px] text-xs font-semibold">CARB 210g</span>
              <span className="bg-[#F0997B] text-[#1a1c1a] px-2 py-1 rounded-[10px] text-xs font-semibold">FAT 62g</span>
            </div>

            {/* Mock Log */}
            <div className="space-y-3 mt-2">
              <div className="font-medium text-sm text-[var(--color-on-surface-variant)] uppercase tracking-wider">Breakfast</div>
              <div className="bg-[var(--color-surface-container)] rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <div className="font-medium">Oatmeal with berries</div>
                  <div className="text-xs text-[var(--color-tertiary)] mt-1">420 kcal &middot; 14g Pro</div>
                </div>
                <div className="bg-[var(--color-surface-container-lowest)] p-2 rounded-full shadow-sm text-[var(--color-primary)]">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
              </div>

              <div className="font-medium text-sm text-[var(--color-on-surface-variant)] uppercase tracking-wider mt-4">Lunch</div>
              <div className="bg-[var(--color-surface-container)] rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <div className="font-medium">Grilled Chicken Salad</div>
                  <div className="text-xs text-[var(--color-tertiary)] mt-1">540 kcal &middot; 42g Pro</div>
                </div>
                <div className="bg-[var(--color-surface-container-lowest)] p-2 rounded-full shadow-sm text-[var(--color-primary)]">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
              </div>
            </div>

            {/* Gemini Accent */}
            <div className="mt-4 bg-[var(--color-secondary-container)] p-4 rounded-2xl border border-[var(--color-secondary-fixed-dim)]">
              <div className="flex items-center gap-2 mb-2 text-[var(--color-secondary)]">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                <span className="text-xs font-bold uppercase tracking-wider">Gemini Insight</span>
              </div>
              <p className="text-sm font-medium text-[var(--color-on-surface)]">
                You're missing healthy fats. Try adding half an avocado to your dinner tonight to hit your macros perfectly.
              </p>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
}
