
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAchievements } from "@/lib/hooks/use-achievements-store";
import { achievements as allAchievements } from "@/lib/achievements";
import { Check, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

export default function AchievementsPage() {
    const { unlockedAchievements, isLoaded } = useAchievements();

    if (!isLoaded) {
        return (
            <main className="p-4 md:p-6">
                <div className="space-y-2 mb-6">
                    <Skeleton className="h-8 w-1/3" />
                    <Skeleton className="h-4 w-2/3" />
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                         <Card key={i} className="flex flex-col items-center justify-center p-6 text-center">
                            <Skeleton className="h-16 w-16 rounded-full mb-4" />
                            <Skeleton className="h-6 w-3/4 mb-2" />
                            <Skeleton className="h-4 w-1/2" />
                         </Card>
                    ))}
                </div>
            </main>
        )
    }

  return (
    <main className="p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Your Achievements</h1>
        <p className="text-muted-foreground">
          Celebrate your progress! Here are the badges you've earned on your wellness journey.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {allAchievements.map((achievement) => {
          const isUnlocked = !!unlockedAchievements[achievement.id];
          const unlockedDate = unlockedAchievements[achievement.id];

          return (
            <Card
              key={achievement.id}
              className={cn(
                "flex flex-col items-center p-6 text-center transition-all",
                isUnlocked ? "border-primary shadow-lg" : "bg-muted/50"
              )}
            >
                <div className={cn("relative rounded-full p-4 mb-4", isUnlocked ? "bg-primary/20 text-primary-foreground" : "bg-muted text-muted-foreground")}>
                    {isUnlocked ? <achievement.icon className="h-12 w-12" /> : <Lock className="h-12 w-12" />}
                    {isUnlocked && <Check className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-green-500 text-white p-1" />}
                </div>

              <CardHeader className="p-0">
                <CardTitle className="text-lg">{achievement.name}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-2">
                <CardDescription className={cn(isUnlocked ? "text-foreground" : "text-muted-foreground")}>
                    {achievement.description}
                </CardDescription>
                {isUnlocked && (
                    <p className="text-xs text-muted-foreground mt-2">
                        Unlocked on {format(new Date(unlockedDate), 'MMM d, yyyy')}
                    </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </main>
  );
}
