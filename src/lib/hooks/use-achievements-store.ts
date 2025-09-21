
"use client";

import { useState, useEffect, useCallback } from 'react';
import type { UnlockedAchievements } from '@/lib/types';
import { formatISO } from 'date-fns';

const STORE_KEY = 'mindspark-achievements';

export function useAchievements() {
  const [unlockedAchievements, setUnlockedAchievements] = useState<UnlockedAchievements>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedAchievements = localStorage.getItem(STORE_KEY);
      if (storedAchievements) {
        setUnlockedAchievements(JSON.parse(storedAchievements));
      }
    } catch (error) {
      console.error("Could not load achievements from localStorage", error);
    } finally {
        setIsLoaded(true);
    }
  }, []);

  const unlockAchievement = useCallback((achievementId: string) => {
    setUnlockedAchievements(prev => {
        // Only unlock if it hasn't been unlocked before
        if (prev[achievementId]) {
            return prev;
        }

        const newAchievements = {
            ...prev,
            [achievementId]: formatISO(new Date()),
        };

        try {
            localStorage.setItem(STORE_KEY, JSON.stringify(newAchievements));
            console.log(`Achievement unlocked: ${achievementId}`);
        } catch (error) {
            console.error("Could not save achievements to localStorage", error);
        }

        return newAchievements;
    });
  }, []);

  return { unlockedAchievements, unlockAchievement, isLoaded };
}
