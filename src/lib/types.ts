export type Mood = 'Happy' | 'Calm' | 'Neutral' | 'Anxious' | 'Sad';

export type MoodEntry = {
  date: string; // YYYY-MM-DD
  mood: Mood;
};

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isCrisis?: boolean;
  crisisResponse?: string;
};

export type Achievement = {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type UnlockedAchievements = {
  [key: string]: string; // { achievementId: unlockedDate }
};
