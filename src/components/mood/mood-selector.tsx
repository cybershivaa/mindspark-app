
"use client";

import { Button } from '@/components/ui/button';
import type { Mood, MoodEntry } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

type MoodOption = {
  mood: Mood;
  emoji: string;
  color: string;
  hoverColor: string;
};

const moodOptions: MoodOption[] = [
    { mood: 'Happy', emoji: '😊', color: 'bg-yellow-300/50 text-yellow-800', hoverColor: 'hover:bg-yellow-300/70' },
    { mood: 'Calm', emoji: '😌', color: 'bg-green-300/50 text-green-800', hoverColor: 'hover:bg-green-300/70' },
    { mood: 'Neutral', emoji: '😐', color: 'bg-gray-300/50 text-gray-800', hoverColor: 'hover:bg-gray-300/70' },
    { mood: 'Anxious', emoji: '😟', color: 'bg-purple-300/50 text-purple-800', hoverColor: 'hover:bg-purple-300/70' },
    { mood: 'Sad', emoji: '😢', color: 'bg-blue-300/50 text-blue-800', hoverColor: 'hover:bg-blue-300/70' },
];

interface MoodSelectorProps {
  onSelectMood: (mood: Mood) => void;
  history: MoodEntry[];
}

export function MoodSelector({ onSelectMood, history }: MoodSelectorProps) {
  const today = format(new Date(), 'yyyy-MM-dd');
  const todaysMood = history.find(entry => entry.date === today)?.mood;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
      {moodOptions.map(({ mood, emoji, color, hoverColor }) => (
        <Button
          key={mood}
          variant="outline"
          className={cn(
            "flex flex-col h-28 w-full gap-2 rounded-lg transition-all text-base font-medium",
            todaysMood === mood
              ? `ring-2 ring-primary-foreground border-primary-foreground shadow-lg ${color}`
              : `${hoverColor} hover:shadow-lg hover:-translate-y-1`
          )}
          onClick={() => onSelectMood(mood)}
        >
          <span className="text-5xl">{emoji}</span>
          <span>{mood}</span>
        </Button>
      ))}
    </div>
  );
}
