import { BreathingExercise } from "@/components/breathing-exercise";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function BreathingPage() {
  return (
    <main className="p-4 md:p-6 flex justify-center items-center h-full">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Calm Your Mind</CardTitle>
          <CardDescription>Follow the guide to practice a simple breathing exercise. Inhale as it expands, exhale as it contracts.</CardDescription>
        </CardHeader>
        <CardContent>
          <BreathingExercise />
        </CardContent>
      </Card>
    </main>
  );
}
