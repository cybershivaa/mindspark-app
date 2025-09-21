import { ResourceFinder } from "@/components/resource-finder";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ResourcesPage() {
  return (
    <main className="p-4 md:p-6">
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Resource Compass</CardTitle>
          <CardDescription>
            Describe what's on your mind and enter your location to find verified local and professional mental health services.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResourceFinder />
        </CardContent>
      </Card>
    </main>
  );
}
