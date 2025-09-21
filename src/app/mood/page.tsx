
"use client";

import { MoodSelector } from '@/components/mood/mood-selector';
import { MoodHistoryChart } from '@/components/mood/mood-history-chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useMoodStore } from '@/lib/hooks/use-mood-store';
import { Separator } from '@/components/ui/separator';
import { StreakTracker } from '@/components/mood/streak-tracker';

export default function MoodPage() {
  const { moodHistory, addMood, isLoaded } = useMoodStore();

  return (
    <main className="p-4 md:p-6 space-y-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="lg:col-span-2">
                <CardHeader>
                <CardTitle>How are you feeling today?</CardTitle>
                <CardDescription>Select a mood to log how you&apos;re feeling. Your check-in is saved anonymously on this device.</CardDescription>
                </CardHeader>
                <CardContent>
                <MoodSelector onSelectMood={addMood} history={moodHistory} />
                </CardContent>
            </Card>
            <StreakTracker history={moodHistory} isLoaded={isLoaded} />
        </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Your Mood Journey</CardTitle>
          <CardDescription>Here&apos;s a visualization of your mood check-ins over the past week.</CardDescription>
        </CardHeader>
        <CardContent>
          <MoodHistoryChart history={moodHistory} isLoaded={isLoaded} />
        </CardContent>
      </Card>
    </main>
  );
}
