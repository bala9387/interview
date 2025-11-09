'use server';

/**
 * @fileOverview Analyzes a hiring poster to extract required skills and technologies.
 *
 * - analyzeHiringPoster - A function that handles the hiring poster analysis process.
 * - AnalyzeHiringPosterInput - The input type for the analyzeHiringPoster function.
 * - AnalyzeHiringPosterOutput - The return type for the analyzeHiringPoster function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeHiringPosterInputSchema = z.object({
  fileDataUri: z
    .string()
    .describe(
      "A hiring poster image as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeHiringPosterInput = z.infer<typeof AnalyzeHiringPosterInputSchema>;

const AnalyzeHiringPosterOutputSchema = z.object({
  roleTitle: z.string().describe('The title of the role being advertised.'),
  extractedSkills: z
    .array(z.string())
    .describe('A list of skills extracted from the job poster.'),
  tools: z.array(z.string()).describe('A list of tools mentioned in the job poster.'),
  languages: z
    .array(z.string())
    .describe('A list of programming languages mentioned in the job poster.'),
  seniority: z.string().describe('The seniority level of the role.'),
});
export type AnalyzeHiringPosterOutput = z.infer<typeof AnalyzeHiringPosterOutputSchema>;

export async function analyzeHiringPoster(
  input: AnalyzeHiringPosterInput
): Promise<AnalyzeHiringPosterOutput> {
  return analyzeHiringPosterFlow(input);
}

const analyzeHiringPosterPrompt = ai.definePrompt({
  name: 'analyzeHiringPosterPrompt',
  input: {schema: AnalyzeHiringPosterInputSchema},
  output: {schema: AnalyzeHiringPosterOutputSchema},
  prompt: `You are an expert AI job poster analyzer.

You will extract the role title, skills, tools, languages, and seniority level from the job poster provided.

Analyze the following job poster:

{{media url=fileDataUri}}`,
});

const analyzeHiringPosterFlow = ai.defineFlow(
  {
    name: 'analyzeHiringPosterFlow',
    inputSchema: AnalyzeHiringPosterInputSchema,
    outputSchema: AnalyzeHiringPosterOutputSchema,
  },
  async input => {
    const {output} = await analyzeHiringPosterPrompt(input);
    return output!;
  }
);
