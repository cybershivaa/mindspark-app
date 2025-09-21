"use server";

import { generateEmpatheticResponse } from "@/ai/flows/ai-empathy-tool";
import { suggestResources } from "@/ai/flows/personalized-resource-suggestions";
import { z } from "zod";

const chatSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

export async function getEmpatheticResponseAction(prevState: any, formData: FormData) {
  const validatedFields = chatSchema.safeParse({
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const response = await generateEmpatheticResponse({ message: validatedFields.data.message });
    return { 
      response: response.response,
      isCrisis: response.isCrisis,
      crisisResponse: response.crisisResponse
    };
  } catch (error) {
    console.error(error);
    return { error: "Failed to get a response. Please try again." };
  }
}

const resourceSchema = z.object({
  concerns: z.string().min(10, "Please describe your concerns in a bit more detail."),
  location: z.string().optional(),
});

export async function getResourceSuggestionsAction(prevState: any, formData: FormData) {
  const validatedFields = resourceSchema.safeParse({
    concerns: formData.get('concerns'),
    location: formData.get('location'),
  });

  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors;
    return {
      suggestions: [],
      error: fieldErrors.concerns?.[0] || fieldErrors.location?.[0] || "Invalid input.",
    };
  }
  
  try {
    const llmResponse = await suggestResources({ 
        userConcerns: validatedFields.data.concerns,
        location: validatedFields.data.location
    });

    if (llmResponse.suggestedResources.length === 0) {
        return {
            suggestions: [],
            error: "No local resources found for your search. You can always reach out to national support lines."
        }
    }

    return { suggestions: llmResponse.suggestedResources };
  } catch (error) {
    console.error(error);
    return { suggestions: [], error: "Failed to get suggestions. Please try again." };
  }
}
