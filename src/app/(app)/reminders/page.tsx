'use client';

import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { createMealReminder, deleteMealReminder } from '@/lib/googleCalendar';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { Bell, Clock, Calendar, X } from 'lucide-react';

interface Reminder {
  id: string;
  time: string;
  mealType: string;
  eventId?: string;
}

export default function RemindersPage() {
  const { data: session } = useSession();
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [newTime, setNewTime] = useState('12:00');
  const [newMealType, setNewMealType] = useState('Lunch');

  const handleAddReminder = async () => {
    if (!session?.accessToken) {
      alert('Please sign out and sign back in to grant Google Calendar permissions.');
      return;
    }

    setIsSyncing(true);
    try {
      const { googleEventId } = await createMealReminder(session.accessToken as string, {
        time: newTime,
        mealType: newMealType,
        note: `Time to log your ${newMealType} in NutriLog to stay on track!`
      });

      setReminders([...reminders, {
        id: crypto.randomUUID(),
        time: newTime,
        mealType: newMealType,
        eventId: googleEventId
      }]);
    } catch (err) {
      console.error(err);
      alert('Failed to sync with Calendar. Check console for details.');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleDelete = async (r: Reminder) => {
    if (r.eventId && session?.accessToken) {
      try {
        await deleteMealReminder(session.accessToken as string, r.eventId);
      } catch (err) {
        console.error('Failed to delete remote event', err);
      }
    }
    setReminders(reminders.filter(rem => rem.id !== r.id));
  };

  return (
    <div className="p-6 lg:p-10 max-w-2xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
      
      <div>
        <h1 className="text-3xl font-display font-medium text-[var(--color-on-surface)] flex items-center gap-3">
          Calendar Sync
          <Calendar className="w-6 h-6 text-[#85B7EB]" />
        </h1>
        <p className="text-[var(--color-on-surface-variant)] mt-1">
          Automatically push meal reminders directly to your Google Calendar. Never forget to log your food.
        </p>
      </div>

      <div className="bg-[var(--color-surface-container-lowest)] p-6 sm:p-8 rounded-[32px] border border-[var(--color-outline-variant)] shadow-sm space-y-8">
        
        <div className="grid sm:grid-cols-2 gap-4 items-end">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[var(--color-on-surface-variant)]">Reminder Time</label>
            <div className="relative">
              <input 
                type="time" 
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-[var(--radius-input)] border border-[var(--color-outline-variant)] focus:ring-2 focus:ring-[var(--color-primary)] focus:outline-none bg-transparent"
              />
              <Clock className="w-4 h-4 absolute left-4 top-3.5 text-[var(--color-tertiary)] pointer-events-none" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-[var(--color-on-surface-variant)]">Meal Name</label>
            <select 
              value={newMealType}
              onChange={(e) => setNewMealType(e.target.value)}
              className="w-full h-11 px-4 rounded-[var(--radius-input)] border border-[var(--color-outline-variant)] focus:ring-2 focus:ring-[var(--color-primary)] focus:outline-none bg-transparent appearance-none"
            >
              <option value="Breakfast">Breakfast</option>
              <option value="Snack">Snack</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
            </select>
          </div>
        </div>
        
        <PrimaryButton 
          onClick={handleAddReminder} 
          disabled={isSyncing} 
          className="w-full"
        >
          {isSyncing ? 'Syncing with Google...' : 'Add to Google Calendar'}
        </PrimaryButton>
      </div>

      <div>
        <h3 className="font-semibold text-[var(--color-on-surface)] uppercase text-sm tracking-wider mb-4 px-1">Active Reminders</h3>
        
        {reminders.length > 0 ? (
          <div className="space-y-3">
            {reminders.map(r => (
              <div key={r.id} className="bg-[var(--color-surface)] p-4 rounded-2xl border border-[var(--color-outline-variant)] flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#85B7EB]/20 flex items-center justify-center text-[#2A5C91]">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-medium text-lg leading-none">{r.time}</div>
                    <div className="text-xs font-semibold text-[var(--color-tertiary)] uppercase tracking-wider mt-1">{r.mealType}</div>
                  </div>
                </div>
                <button 
                  onClick={() => handleDelete(r)}
                  className="w-8 h-8 rounded-full border border-transparent flex items-center justify-center text-[var(--color-tertiary)] group-hover:bg-[var(--color-error-container)] group-hover:text-[var(--color-error)] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center p-8 border border-dashed border-[var(--color-outline-variant)] rounded-[24px]">
            <Bell className="w-8 h-8 mx-auto text-[var(--color-outline)] mb-3" />
            <p className="text-[var(--color-on-surface-variant)]">No active rules. Set up a schedule above.</p>
          </div>
        )}
      </div>

    </div>
  );
}
