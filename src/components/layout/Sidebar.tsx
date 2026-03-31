'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Utensils, History, Sparkles, Bell, Settings, HelpCircle, LogOut } from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Utensils, label: 'Journal', href: '/log' },
  { icon: History, label: 'Insights', href: '/history' },
  { icon: Sparkles, label: 'Suggestions', href: '/suggestions' },
  { icon: Bell, label: 'Reminders', href: '/reminders' },
];

const bottomNavItems = [
  { icon: Settings, label: 'Settings', href: '/settings' },
  { icon: HelpCircle, label: 'Support', href: '/support' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-4 top-4 bottom-4 w-[220px] bg-[var(--color-surface-container-low)]/80 backdrop-blur-[20px] rounded-3xl border border-[#e9e8e5] hidden lg:flex flex-col z-40 shadow-xl shadow-black/5">
      <div className="p-6 pb-2">
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] text-white flex items-center justify-center font-bold text-lg leading-none shadow-sm group-hover:bg-[var(--color-primary-container)] transition-colors">
            N
          </div>
          <span className="font-display font-medium text-xl tracking-tight text-[var(--color-primary)]">
            NutriLog
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-button)] font-medium text-sm transition-all duration-200 group ${
                isActive 
                  ? 'bg-[var(--color-primary-fixed)] text-[var(--color-primary)]' 
                  : 'text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] hover:text-[var(--color-on-surface)]'
              }`}
            >
              <item.icon className="w-5 h-5 opacity-90 stroke-[1.5]" />
              {item.label}
            </Link>
          );
        })}

        <div className="mt-8 mb-4">
          <div className="px-3 text-xs font-semibold text-[var(--color-tertiary)] uppercase tracking-wider">
            Account
          </div>
        </div>

        {bottomNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-button)] font-medium text-sm transition-all duration-200 group ${
                isActive 
                  ? 'bg-[var(--color-primary-fixed)] text-[var(--color-primary)]' 
                  : 'text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] hover:text-[var(--color-on-surface)]'
              }`}
            >
              <item.icon className="w-5 h-5 opacity-90 stroke-[1.5]" />
              {item.label}
            </Link>
          );
        })}
        
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-button)] font-medium text-sm text-[var(--color-on-surface-variant)] hover:bg-[var(--color-error-container)] hover:text-[var(--color-error)] transition-colors mt-2 text-left">
          <LogOut className="w-5 h-5 stroke-[1.5]" />
          Sign Out
        </button>
      </nav>

      <div className="p-4 mt-auto">
        <Link href="/settings" className="flex items-center gap-3 p-3 rounded-2xl bg-[var(--color-surface)] shadow-sm border border-[#e9e8e5] hover:shadow-md transition-shadow">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-primary-container)] text-white flex items-center justify-center font-medium">
            AW
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Alex Wellness</p>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--color-secondary-container)] text-[var(--color-secondary)]">
              Premium
            </span>
          </div>
        </Link>
      </div>
    </aside>
  );
}
