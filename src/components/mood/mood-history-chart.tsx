"use client";

import { useMemo } from 'react';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Card } from '@/components/ui/card';
import type { MoodEntry, Mood } from '@/lib/types';
import { subDays, format } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';

const moodToValue: Record<Mood, number> = {
  Sad: 1,
  Anxious: 2,
  Neutral: 3,
  Calm: 4,
  Happy: 5,
};

const chartConfig = {
  mood: {
    label: 'Mood',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

interface MoodHistoryChartProps {
  history: MoodEntry[];
  isLoaded: boolean;
}

export function MoodHistoryChart({ history, isLoaded }: MoodHistoryChartProps) {
  const chartData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => subDays(new Date(), i)).reverse();
    return last7Days.map(day => {
      const formattedDate = format(day, 'yyyy-MM-dd');
      const entry = history.find(e => e.date === formattedDate);
      return {
        date: format(day, 'EEE'),
        mood: entry ? moodToValue[entry.mood] : 0,
        moodLabel: entry ? entry.mood : 'No Entry'
      };
    });
  }, [history]);
  
  if (!isLoaded) {
    return <Skeleton className="h-[350px] w-full" />;
  }
  
  const hasData = history.length > 0;

  if (!hasData) {
    return (
      <div className="h-[350px] w-full flex items-center justify-center bg-muted/50 rounded-lg">
        <p className="text-muted-foreground">No mood data recorded yet. Start by selecting your mood for today!</p>
      </div>
    );
  }

  return (
    <div className="h-[350px] w-full">
      <ChartContainer config={chartConfig}>
        <BarChart 
          data={chartData} 
          accessibilityLayer
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            stroke="hsl(var(--muted-foreground))"
          />
          <YAxis
            domain={[0, 5]}
            ticks={[1, 2, 3, 4, 5]}
            tickFormatter={(value) => (Object.keys(moodToValue) as Mood[]).find(key => moodToValue[key] === value) || ''}
            stroke="hsl(var(--muted-foreground))"
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent
              labelKey='moodLabel'
              indicator="dot"
              formatter={(value, name) => {
                if (name === 'mood' && typeof value === 'number' && value > 0) {
                    const moodLabel = (Object.keys(moodToValue) as Mood[]).find(key => moodToValue[key] === value);
                    return <div className="flex flex-col gap-1">
                        <span className="font-bold">{moodLabel}</span>
                        <span>Logged on {name}</span>
                    </div>
                }
                return 'No Entry'
              }}
            />}
          />
          <Bar dataKey="mood" fill="var(--color-mood)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
