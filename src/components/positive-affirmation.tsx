"use client";

import { useState, useEffect } from 'react';
import { affirmations } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

export function PositiveAffirmation() {
  const [affirmation, setAffirmation] = useState('');

  useEffect(() => {
    // Run only on the client to avoid hydration mismatch
    setAffirmation(affirmations[Math.floor(Math.random() * affirmations.length)]);
  }, []);

  if (!affirmation) {
    return null;
  }

  return (
    <div className="text-center group-data-[collapsible=icon]:hidden">
        <p className="text-xs text-muted-foreground mb-2">Positive Affirmation</p>
        <p className="text-sm font-medium">"{affirmation}"</p>
    </div>
  );
}
