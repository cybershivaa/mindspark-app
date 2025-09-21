
"use client";

import { useActionState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getResourceSuggestionsAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";

const resourceSchema = z.object({
  concerns: z.string().min(10, "Please describe your concerns in a bit more detail."),
  location: z.string().optional(),
});

type ResourceFormValues = z.infer<typeof resourceSchema>;

export function ResourceFinder() {
  const [state, formAction] = useActionState(getResourceSuggestionsAction, {
    suggestions: [],
    error: undefined,
  });

  const form = useForm<ResourceFormValues>({
    resolver: zodResolver(resourceSchema),
    defaultValues: { concerns: "", location: "" },
  });

  const { isSubmitting } = form.formState;

  useEffect(() => {
    // Reset form fields after a successful submission.
    if (state.suggestions && state.suggestions.length > 0 && !isSubmitting) {
      form.reset();
    }
  }, [state, isSubmitting, form]);

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form action={formAction} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="concerns"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>My concerns</FormLabel>
                        <FormControl>
                        <Textarea
                            placeholder="e.g., I've been feeling really anxious about school lately and have trouble sleeping."
                            {...field}
                            rows={4}
                        />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>My Location (Optional)</FormLabel>
                        <FormControl>
                        <Input
                            placeholder="e.g., San Francisco, CA or 94103"
                            {...field}
                        />
                        </FormControl>
                        <FormDescription>
                          Providing your location helps find local resources. If left blank, we'll show national ones.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Finding resources...
              </>
            ) : (
              "Get Suggestions"
            )}
          </Button>
        </form>
      </Form>

      {state.error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state.suggestions && state.suggestions.length > 0 && (
        <div className="space-y-4 pt-4">
            <h3 className="text-xl font-semibold">Suggested Resources</h3>
            <p className="text-sm text-muted-foreground">
                Here are some resources that might be helpful. These are suggestions and not a substitute for professional medical advice.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
            {state.suggestions.map((suggestion, index) => (
                <Card key={index}>
                    <CardHeader>
                        <CardTitle className="text-lg">
                          {suggestion.name}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                    </CardContent>
                </Card>
            ))}
            </div>
        </div>
      )}
    </div>
  );
}
