'use server';
/**
 * @fileOverview An AI-powered tool that provides personalized interior design style recommendations and mood board suggestions.
 *
 * - aiDesignStyleRecommender - A function that handles the design style recommendation process.
 * - AiDesignStyleRecommenderInput - The input type for the aiDesignStyleRecommender function.
 * - AiDesignStyleRecommenderOutput - The return type for the aiDesignStyleRecommender function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiDesignStyleRecommenderInputSchema = z.object({
  roomType: z
    .string()
    .describe(
      'The type of room the user is designing (e.g., "Living Room", "Bedroom", "Kitchen").'
    ),
  moodPreference: z
    .string()
    .describe(
      'Words describing the desired mood or feeling for the space (e.g., "Cozy and warm", "Modern and sleek", "Luxurious and elegant").'
    ),
  colorPreference: z
    .string()
    .optional()
    .describe(
      'Optional: Preferred colors or color palettes (e.g., "Neutrals with pops of green", "Dark and moody", "Bright and airy").'
    ),
  stylePreference: z
    .string()
    .optional()
    .describe(
      'Optional: Any specific design styles the user likes or dislikes (e.g., "I like Scandinavian but dislike traditional").'
    ),
  budgetRange: z
    .string()
    .optional()
    .describe(
      'Optional: User\'s approximate budget for the design (e.g., "Budget-friendly", "Mid-range", "Luxury").'
    ),
  inspirationImage: z
    .string()
    .optional()
    .describe(
      "Optional: A photo or image providing design inspiration, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AiDesignStyleRecommenderInput = z.infer<
  typeof AiDesignStyleRecommenderInputSchema
>;

const AiDesignStyleRecommenderOutputSchema = z.object({
  recommendedStyle: z
    .string()
    .describe('The name of the recommended interior design style.'),
  styleDescription: z
    .string()
    .describe(
      'A detailed description of the recommended style, including its characteristics and aesthetic.'
    ),
  keyElements: z
    .array(z.string())
    .describe(
      'An array of key furniture pieces, decor items, and architectural features typical of the recommended style.'
    ),
  colorPalette: z
    .array(z.string())
    .describe(
      'An array of dominant colors in the recommended style (e.g., ["#F5F0E8", "#B8AFA0", "#C9A96E"]).'
    ),
  moodBoardDescription: z
    .string()
    .describe(
      'A descriptive summary of the visual elements and overall vibe for a mood board.'
    ),
  moodBoardImagePrompt: z
    .string()
    .describe(
      'A concise text prompt suitable for an image generation model to create an image representing the mood board for the recommended style.'
    ),
});
export type AiDesignStyleRecommenderOutput = z.infer<
  typeof AiDesignStyleRecommenderOutputSchema
>;

export async function aiDesignStyleRecommender(
  input: AiDesignStyleRecommenderInput
): Promise<AiDesignStyleRecommenderOutput> {
  return aiDesignStyleRecommenderFlow(input);
}

const recommendDesignPrompt = ai.definePrompt({
  name: 'recommendDesignPrompt',
  input: { schema: AiDesignStyleRecommenderInputSchema },
  output: { schema: AiDesignStyleRecommenderOutputSchema },
  prompt: `You are an expert interior designer. Your task is to recommend a suitable interior design style and provide elements for a mood board based on the user's preferences.

Here are the user's preferences:

Room Type: {{{roomType}}}
Desired Mood: {{{moodPreference}}}

{{#if colorPreference}}
Preferred Colors: {{{colorPreference}}}
{{/if}}

{{#if stylePreference}}
Style Likes/Dislikes: {{{stylePreference}}}
{{/if}}

{{#if budgetRange}}
Budget Range: {{{budgetRange}}}
{{/if}}

{{#if inspirationImage}}
Inspiration Image: {{media url=inspirationImage}}
{{/if}}

Based on these details, recommend a single interior design style. Provide a detailed description of the style, list its key elements (furniture, decor, features), suggest a color palette using hex codes, and create a descriptive summary for a mood board. Finally, generate a concise prompt that can be used by an image generation model to create an actual mood board image for this recommended style. The mood board image prompt should be focused on visual aesthetics and typical elements of the style.

Ensure your output is a JSON object matching the following schema:

`,
});

const aiDesignStyleRecommenderFlow = ai.defineFlow(
  {
    name: 'aiDesignStyleRecommenderFlow',
    inputSchema: AiDesignStyleRecommenderInputSchema,
    outputSchema: AiDesignStyleRecommenderOutputSchema,
  },
  async (input) => {
    const { output } = await recommendDesignPrompt(input);
    return output!;
  }
);
