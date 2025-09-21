'use server';

/**
 * @fileOverview AI-powered flow to suggest relevant mental health resources based on user concerns and optionally, location.
 *
 * - suggestResources - A function that suggests mental health resources.
 * - SuggestResourcesInput - The input type for the suggestResources function.
 * - SuggestResourcesOutput - The return type for the suggestResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestResourcesInputSchema = z.object({
  userConcerns: z
    .string()
    .describe('The mental health concerns expressed by the user.'),
  location: z.string().optional().describe('The user\'s location (e.g., city, state, or ZIP code).'),
});
export type SuggestResourcesInput = z.infer<typeof SuggestResourcesInputSchema>;

const ResourceSchema = z.object({
    name: z.string().describe('The name of the resource or organization.'),
    description: z.string().describe('A brief description of the resource and why it is relevant.')
});

const SuggestResourcesOutputSchema = z.object({
  suggestedResources: z
    .array(ResourceSchema)
    .describe('A list of relevant local or national mental health resources.'),
});
export type SuggestResourcesOutput = z.infer<typeof SuggestResourcesOutputSchema>;

export async function suggestResources(input: SuggestResourcesInput): Promise<SuggestResourcesOutput> {
  return suggestResourcesFlow(input);
}

const findLocalResourcesTool = ai.defineTool(
    {
        name: 'findLocalResources',
        description: 'Finds local mental health resources based on a location and the user\'s concerns. Use this if a location is provided.',
        inputSchema: z.object({
            location: z.string().describe("The user's location."),
            concerns: z.string().describe("The user's concerns."),
        }),
        outputSchema: z.object({
            resources: z.array(ResourceSchema),
        }),
    },
    async (input) => {
        // In a real application, this would query a database of verified mental health providers.
        // For this demo, we will return more varied mock data for different locations.
        console.log(`Searching for local resources in ${input.location} for concerns: ${input.concerns}`);
        const location = input.location.toLowerCase();
        let resources = [];

        if (location.includes('san francisco')) {
            resources = [
                { name: 'SF State Psychology Clinic', description: 'Offers low-cost, sliding-scale therapy services provided by doctoral students under supervision.' },
                { name: 'Richmond Area Multi-Services (RAMS)', description: 'Provides comprehensive mental health services with a focus on the Asian & Pacific Islander community.' },
                { name: 'SF Suicide Prevention', description: '24/7 crisis hotline and support for those in immediate distress in San Francisco.' },
            ];
        } else if (location.includes('new york')) {
            resources = [
                { name: 'The Institute for Family Health', description: 'Federally qualified health center providing affordable mental health care at various locations in NYC.' },
                { name: 'NYC Well', description: 'Free, confidential mental health support. Speak to a counselor 24/7 via phone, text, or chat.' },
                { name: 'Vibrant Emotional Health', description: 'Operates the 988 Suicide & Crisis Lifeline, providing immediate support.' },
            ];
        } else {
             resources = [
                { name: `Community Mental Health Center of ${input.location}`, description: 'Provides affordable, low-cost counseling and therapy services for a wide range of issues.' },
                { name: `NAMI ${input.location}`, description: 'Offers support groups and educational resources for individuals and families affected by mental illness.' },
                { name: `Crisis Support Services of ${input.location}`, description: '24/7 crisis hotline and support for those in immediate distress.' },
                { name: `School Counselor Association of ${input.location}`, description: 'Provides connections to local school counselors for students.' },
            ]
        }
        
        return { resources };
    }
);

const findNationalResourcesTool = ai.defineTool(
    {
        name: 'findNationalResources',
        description: 'Finds national mental health resources. Use this if a location is not provided.',
        inputSchema: z.object({
            concerns: z.string().describe("The user's concerns."),
        }),
        outputSchema: z.object({
            resources: z.array(ResourceSchema),
        }),
    },
    async (input) => {
        // In a real application, this would query a database of verified national mental health providers.
        // For this demo, we will return mock data for national resources.
        console.log(`Searching for national resources for concerns: ${input.concerns}`);
        return {
            resources: [
                { name: 'The Trevor Project', description: 'Provides crisis intervention and suicide prevention services to lesbian, gay, bisexual, transgender, queer & questioning (LGBTQ) young people under 25.' },
                { name: 'Crisis Text Line', description: 'Text HOME to 741741 from anywhere in the US, anytime, about any type of crisis.' },
                { name: 'National Suicide Prevention Lifeline', description: 'Call or text 988 anytime in the US. A free, 24/7 service that can provide suicidal persons or those around them with support, information, and local resources.' },
                { name: 'SAMHSA National Helpline', description: 'Free, confidential, 24/7, 365-day-a-year treatment referral and information service (in English and Spanish) for individuals and families facing mental and/or substance use disorders.' },
            ]
        };
    }
);

const prompt = ai.definePrompt({
  name: 'suggestResourcesPrompt',
  input: {schema: SuggestResourcesInputSchema},
  output: {schema: SuggestResourcesOutputSchema},
  tools: [findLocalResourcesTool, findNationalResourcesTool],
  prompt: `You are an AI mental health assistant. A user has expressed concerns and optionally provided their location.
Your goal is to provide a list of relevant mental health resources.

If the user provides a location, use the findLocalResources tool to find resources.
If the user does not provide a location, use the findNationalResources tool to find general, national resources.

Once you have the list of resources from the tool, format them into the 'suggestedResources' output. Do not make up resources.

User Concerns: {{{userConcerns}}}
{{#if location}}
Location: {{{location}}}
{{/if}}
`,
});

const suggestResourcesFlow = ai.defineFlow(
  {
    name: 'suggestResourcesFlow',
    inputSchema: SuggestResourcesInputSchema,
    outputSchema: SuggestResourcesOutputSchema,
  },
  async input => {
    const llmResponse = await prompt(input);

    const toolRequest = llmResponse.toolRequest();
    if (toolRequest) {
      const toolResponse = await toolRequest.run();
      const finalResponse = await llmResponse.continue(toolResponse);
      return finalResponse.output!;
    }

    return llmResponse.output!;
  }
);
