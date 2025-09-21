"use client";

import { useState, useEffect, useCallback } from 'react';
import type { MoodEntry, Mood } from '@/lib/types';
import { format } from 'date-fns';
import { useAchievements } from './use-achievements-store';

const STORE_KEY = 'mindspark-mood-history';

export function useMoodStore() {
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { unlockAchievement } = useAchievements();

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem(STORE_KEY);
      if (storedHistory) {
        setMoodHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Could not load mood history from localStorage", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const addMood = useCallback((mood: Mood) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const newEntry: MoodEntry = { date: today, mood };
    
    setMoodHistory(prevHistory => {
      // Replace today's entry if it exists, otherwise add a new one
      const otherDays = prevHistory.filter(entry => entry.date !== today);
      const updatedHistory = [...otherDays, newEntry];
      
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(updatedHistory));
        // After the first check-in, unlock the 'first-check-in' achievement
        if (updatedHistory.length > 0) {
            unlockAchievement('first-check-in');
        }
      } catch (error) {
        console.error("Could not save mood history to localStorage", error);
      }
      
      return updatedHistory;
    });
  }, [unlockAchievement]);

  return { moodHistory, addMood, isLoaded };
}
