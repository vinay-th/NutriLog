export async function createMealReminder(accessToken: string, reminder: { time: string, mealType: string, note: string }) {
  const [hours, minutes] = reminder.time.split(':');
  
  // Set for today at the given time
  const startDate = new Date();
  startDate.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);

  const endDate = new Date(startDate);
  endDate.setMinutes(endDate.getMinutes() + 15);

  const event = {
    summary: `🍽️ NutriLog Reminder: ${reminder.mealType}`,
    description: reminder.note || `Time to log your ${reminder.mealType} on NutriLog!`,
    start: {
      dateTime: startDate.toISOString(),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
    end: {
      dateTime: endDate.toISOString(),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
    reminders: {
      useDefault: false,
      overrides: [
        { method: 'popup', minutes: 5 },
      ],
    },
  };

  const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(event),
  });

  if (!response.ok) {
    throw new Error('Failed to create Calendar event');
  }

  const data = await response.json();
  return { googleEventId: data.id };
}

export async function deleteMealReminder(accessToken: string, eventId: string) {
  const response = await fetch(`https://www.googleapis.com/calendar/v3/calendars/primary/events/${eventId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok && response.status !== 404) {
    throw new Error('Failed to delete Calendar event');
  }
}
