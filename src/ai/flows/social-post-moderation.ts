'use server';
/**
 * @fileOverview This file implements the social post moderation flow.
 *
 * It defines:
 * - `moderateSocialPost` -  A function to moderate social posts for toxicity and spam.
 * - `SocialPostModerationInput` - The input type for the `moderateSocialPost` function.
 * - `SocialPostModerationOutput` - The output type for the `moderateSocialPost` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SocialPostModerationInputSchema = z.object({
  content: z.string().describe('The content of the social post to moderate.'),
});
export type SocialPostModerationInput = z.infer<typeof SocialPostModerationInputSchema>;

const SocialPostModerationOutputSchema = z.object({
  isAcceptable: z.boolean().describe('Whether the social post is acceptable or not.'),
  reason: z.string().describe('The reason why the social post is not acceptable, if applicable.'),
});
export type SocialPostModerationOutput = z.infer<typeof SocialPostModerationOutputSchema>;

export async function moderateSocialPost(input: SocialPostModerationInput): Promise<SocialPostModerationOutput> {
  return socialPostModerationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'socialPostModerationPrompt',
  input: {schema: SocialPostModerationInputSchema},
  output: {schema: SocialPostModerationOutputSchema},
  prompt: `You are a social media content moderator for a professional career networking platform.  Your job is to determine whether a given post is acceptable for the platform.  The platform aims to be a safe and professional environment for career-related discussions.

  Here are the guidelines for acceptability:
  - The post should not be toxic, hateful, or discriminatory.
  - The post should not be spam or advertising.
  - The post should be relevant to career-related topics.
  - The post should be respectful and constructive.

  Given the above guidelines, please analyze the following social post and determine if it is acceptable.  If it is not acceptable, please provide a reason.

  Social Post Content: {{{content}}}
`,
});

const socialPostModerationFlow = ai.defineFlow(
  {
    name: 'socialPostModerationFlow',
    inputSchema: SocialPostModerationInputSchema,
    outputSchema: SocialPostModerationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
