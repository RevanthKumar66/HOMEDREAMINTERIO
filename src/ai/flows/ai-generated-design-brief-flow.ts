'use server';
/**
 * @fileOverview A Genkit flow for generating a preliminary design brief and initial concept suggestions
 * based on user input from a multi-step quote request.
 *
 * - aiGeneratedDesignBrief - A function that handles the design brief generation process.
 * - AIGeneratedDesignBriefInput - The input type for the aiGeneratedDesignBrief function.
 * - AIGeneratedDesignBriefOutput - The return type for the aiGeneratedDesignBrief function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIGeneratedDesignBriefInputSchema = z.object({
  projectType: z
    .enum(['Full Home', 'Single Room', 'Renovation', 'Consultation Only'])
    .describe('The type of design project requested.'),
  roomsToDesign:
    z.array(z.string()).describe('A list of rooms the client wants to design.'),
  approxSqft: z.string().describe('Approximate square footage of the space.'),
  currentState: z
    .enum(['Bare', 'Semi-furnished'])
    .describe('The current state of the space.'),
  stylePreference:
    z.enum([
      'Modern',
      'Classic',
      'Contemporary',
      'Minimal',
      'Traditional',
    ])
      .describe('The client\'s preferred design style.')
      .optional(),
  budgetRange: z
    .string()
    .describe('The client\'s approximate budget range for the project.')
    .optional(),
  name: z.string().describe('The client\'s full name.'),
  areaInHyderabad: z.string().describe('The client\'s area within Hyderabad.'),
  additionalMessage: z
    .string()
    .describe('Any additional messages or details from the client.')
    .optional(),
});
export type AIGeneratedDesignBriefInput = z.infer<
  typeof AIGeneratedDesignBriefInputSchema
>;

const AIGeneratedDesignBriefOutputSchema = z.object({
  designBrief: z
    .string()
    .describe('A detailed preliminary design brief summarizing the client\'s vision and requirements.'),
  conceptSuggestions: z
    .array(z.string())
    .describe('A list of initial design ideas, mood board themes, or material suggestions.'),
  keywords: z
    .array(z.string())
    .describe('Key design keywords and themes identified from the client\'s input.'),
});
export type AIGeneratedDesignBriefOutput = z.infer<
  typeof AIGeneratedDesignBriefOutputSchema
>;

export async function aiGeneratedDesignBrief(
  input: AIGeneratedDesignBriefInput
): Promise<AIGeneratedDesignBriefOutput> {
  return aiGeneratedDesignBriefFlow(input);
}

const aiGeneratedDesignBriefPrompt = ai.definePrompt({
  name: 'aiGeneratedDesignBriefPrompt',
  input: {schema: AIGeneratedDesignBriefInputSchema},
  output: {schema: AIGeneratedDesignBriefOutputSchema},
  prompt: `You are an expert interior designer from HOMEDREAMINTERIO, a luxury interior design studio in Hyderabad, known for "We Adopt Your Needs", budget-friendly luxury, and 100% client satisfaction. Your task is to generate a preliminary design brief and initial concept suggestions for a potential client based on their multi-step quote request.

Analyze the following client details and generate a concise, professional design brief that captures their vision. Also, provide 3-5 distinct initial concept suggestions that align with HOMEDREAMINTERIO's brand identity (warm luxury, aspirational yet approachable, trust-driven) and the client's preferences. Finally, extract key design keywords.

Client Information:
Name: {{{name}}}
Area in Hyderabad: {{{areaInHyderabad}}}
Project Type: {{{projectType}}}
Rooms to Design: {{#each roomsToDesign}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Approximate Square Footage: {{{approxSqft}}}
Current State of Space: {{{currentState}}}
{{#if stylePreference}}
Preferred Design Style: {{{stylePreference}}}
{{/if}}
{{#if budgetRange}}
Budget Range: {{{budgetRange}}}
{{/if}}
{{#if additionalMessage}}
Additional Message: {{{additionalMessage}}}
{{/if}}

Consider the HOMEDREAMINTERIO brand identity (luxury, budget-friendly, personalized design) in your suggestions. The design brief should clearly articulate the project scope and client's desires. Concept suggestions should be distinct ideas, possibly touching on color palettes, material choices, or unique features.

Ensure the output is in JSON format, strictly adhering to the AIGeneratedDesignBriefOutputSchema.`,
});

const aiGeneratedDesignBriefFlow = ai.defineFlow(
  {
    name: 'aiGeneratedDesignBriefFlow',
    inputSchema: AIGeneratedDesignBriefInputSchema,
    outputSchema: AIGeneratedDesignBriefOutputSchema,
  },
  async (input) => {
    const {output} = await aiGeneratedDesignBriefPrompt(input);
    if (!output) {
      throw new Error('Failed to generate design brief and concept suggestions.');
    }
    return output;
  }
);
