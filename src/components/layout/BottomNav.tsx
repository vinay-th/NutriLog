'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Utensils, History, Sparkles, Bell } from 'lucide-react';

const mobileNavItems = [
  { icon: LayoutDashboard, label: 'Dash', href: '/dashboard' },
  { icon: Utensils, label: 'Log', href: '/log' },
  { icon: History, label: 'History', href: '/history' },
  { icon: Sparkles, label: 'AI', href: '/suggestions' },
  { icon: Bell, label: 'Alerts', href: '/reminders' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 
        bg-[var(--color-surface)]/80 backdrop-blur-[20px] 
        pb-safe-area shadow-[0_-12px_32px_rgba(26,28,26,0.04)]
        flex items-center justify-around px-2 py-3">
      {mobileNavItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all ${
              isActive 
                ? 'text-[var(--color-primary)]' 
                : 'text-[var(--color-tertiary)] hover:bg-[var(--color-surface-container)] hover:text-[var(--color-on-surface)]'
            }`}
          >
            <div className={`relative flex items-center justify-center w-8 h-8 rounded-full transition-colors ${
              isActive ? 'bg-[var(--color-primary-fixed)]' : 'bg-transparent'
            }`}>
              <item.icon className={`w-5 h-5 ${isActive ? 'stroke-[2px]' : 'stroke-[1.5px]'}`} />
            </div>
            <span className={`text-[10px] mt-0.5 font-medium ${isActive ? 'font-semibold' : ''}`}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
