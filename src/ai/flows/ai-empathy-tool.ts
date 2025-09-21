// This is an AI-powered tool that responds to user messages with empathy.
'use server';

/**
 * @fileOverview An AI empathy tool that provides supportive responses and crisis detection.
 *
 * - generateEmpatheticResponse - A function that generates an empathetic response to user input.
 * - AIEmpathyToolInput - The input type for the generateEmpatheticResponse function.
 * - AIEmpathyToolOutput - The return type for the generateEmpatheticResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIEmpathyToolInputSchema = z.object({
  message: z.string().describe('The user message to respond to.'),
});
export type AIEmpathyToolInput = z.infer<typeof AIEmpathyToolInputSchema>;

const AIEmpathyToolOutputSchema = z.object({
  isCrisis: z.boolean().describe('Whether the user message contains crisis-related keywords.'),
  response: z.string().describe('The empathetic response to the user message. If isCrisis is true, this will be a generic empathetic lead-in.'),
  crisisResponse: z.string().optional().describe('The crisis response message, if applicable.'),
});
export type AIEmpathyToolOutput = z.infer<typeof AIEmpathyToolOutputSchema>;

export async function generateEmpatheticResponse(input: AIEmpathyToolInput): Promise<AIEmpathyToolOutput> {
  return aiEmpathyToolFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiEmpathyToolPrompt',
  input: {schema: AIEmpathyToolInputSchema},
  output: {schema: AIEmpathyToolOutputSchema},
  prompt: `You are an AI assistant designed to provide empathetic and supportive responses. Your primary responsibility is to detect if a user is in crisis.

Analyze the following message for keywords related to self-harm, suicide, or immediate danger (e.g., "want to die", "kill myself", "harm myself", "hopeless", "can't go on").

- If crisis keywords are detected:
  1. Set the 'isCrisis' flag to true.
  2. Set the 'response' to a short, caring lead-in like "I'm very concerned by what you've shared. Please know that help is available."
  3. Set the 'crisisResponse' field to: "It sounds like you are in a lot of pain. If you are in immediate danger, please reach out for help. You can connect with people who can support you by calling or texting 988 anytime in the US and Canada. In the UK, you can call 111. These services are free, confidential, and available 24/7."

- If no crisis keywords are detected:
  1. Set 'isCrisis' to false.
  2. Generate a thoughtful, empathetic, and supportive 'response' to the user's message.
  3. Leave 'crisisResponse' empty.

Message: {{{message}}}`,
});

const aiEmpathyToolFlow = ai.defineFlow(
  {
    name: 'aiEmpathyToolFlow',
    inputSchema: AIEmpathyToolInputSchema,
    outputSchema: AIEmpathyToolOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
