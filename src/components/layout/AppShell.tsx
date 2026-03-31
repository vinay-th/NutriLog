'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[100dvh] w-full bg-[var(--color-surface)] overflow-hidden">
      <Sidebar />
      <main className="flex-1 w-full lg:ml-[220px] overflow-y-auto overflow-x-hidden relative pb-16 lg:pb-0 scroll-smooth">
        {/* We use pb-16 to ensure content isn't covered by BottomNav on mobile */}
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
