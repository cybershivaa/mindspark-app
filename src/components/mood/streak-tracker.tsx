
"use client";

import { useMemo } from 'react';
import { subDays, differenceInCalendarDays, parseISO, format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Flame } from 'lucide-react';
import type { MoodEntry } from '@/lib/types';

interface StreakTrackerProps {
  history: MoodEntry[];
  isLoaded: boolean;
}

function calculateStreak(history: MoodEntry[]): number {
  if (history.length === 0) {
    return 0;
  }
  
  const sortedDates = history.map(h => parseISO(h.date)).sort((a, b) => b.getTime() - a.getTime());

  let streak = 0;
  let today = new Date();
  
  // Check if today or yesterday is the last entry
  const lastEntryDiff = differenceInCalendarDays(today, sortedDates[0]);

  if (lastEntryDiff > 1) {
    return 0; // Streak is broken
  }
  
  if (lastEntryDiff === 0 || lastEntryDiff === 1) {
      streak = 1;
  }

  for (let i = 0; i < sortedDates.length - 1; i++) {
    const diff = differenceInCalendarDays(sortedDates[i], sortedDates[i+1]);
    if (diff === 1) {
      streak++;
    } else {
      break; // Streak is broken
    }
  }

  // If the latest entry was yesterday, and today has no entry, the streak is valid.
  // If the latest entry was today, the logic holds.
  // If the latest entry is older than yesterday, the streak is 0.
  const latestDate = sortedDates[0];
  const daysFromToday = differenceInCalendarDays(new Date(), latestDate);

  if (daysFromToday > 1) return 0;

  return streak;
}


export function StreakTracker({ history, isLoaded }: StreakTrackerProps) {
  const streak = useMemo(() => calculateStreak(history), [history]);

  if (!isLoaded) {
    return <Skeleton className="h-full w-full" />;
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Daily Streak</CardTitle>
        <CardDescription>Check in every day to build your streak and earn sparks!</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center flex-1 gap-4 text-center">
        <div className="relative">
          <Flame
            className="h-32 w-32 text-orange-400"
            fill={streak > 0 ? 'currentColor' : 'none'}
          />
           {streak > 0 && (
             <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                <span className="text-4xl font-bold text-white drop-shadow-lg">{streak}</span>
             </div>
           )}
        </div>
        <p className="font-semibold text-xl">
          {streak > 0 ? `${streak}-Day Streak!` : 'No streak yet.'}
        </p>
        <p className="text-sm text-muted-foreground">
            {streak > 0 ? 'Amazing job! Keep it up.' : 'Check in today to start your streak.'}
        </p>
      </CardContent>
    </Card>
  );
}
