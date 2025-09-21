"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const stages = [
  { name: 'Breathe In', duration: 4000 },
  { name: 'Hold', duration: 4000 },
  { name: 'Breathe Out', duration: 6000 },
  { name: 'Hold', duration: 2000 },
];

export function BreathingExercise() {
  const [isExercising, setIsExercising] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isExercising) {
      timer = setTimeout(() => {
        setStageIndex((prevIndex) => (prevIndex + 1) % stages.length);
      }, stages[stageIndex].duration);
    }
    return () => clearTimeout(timer);
  }, [isExercising, stageIndex]);

  const handleToggle = () => {
    setIsExercising(!isExercising);
    setStageIndex(0);
  };

  const currentStage = stages[stageIndex];
  const isExpanding = currentStage.name === 'Breathe In';

  return (
    <div className="flex flex-col items-center justify-center gap-8 py-8">
      <div className="relative w-48 h-48 flex items-center justify-center">
        <div
          className={cn(
            'absolute w-full h-full rounded-full bg-primary/30 transition-transform duration-[3000ms] ease-in-out',
            isExercising && isExpanding ? 'scale-125' : 'scale-75'
          )}
        />
        <div
          className={cn(
            'absolute w-full h-full rounded-full bg-primary/60 transition-transform duration-[3000ms] ease-in-out',
            isExercising && isExpanding ? 'scale-100' : 'scale-50'
          )}
        />
        <p className="z-10 text-2xl font-medium text-primary-foreground">
          {isExercising ? currentStage.name : 'Ready?'}
        </p>
      </div>
      <Button onClick={handleToggle} size="lg" className="w-32">
        {isExercising ? 'Stop' : 'Begin'}
      </Button>
    </div>
  );
}
