'use server';

/**
 * @fileOverview Analyzes and scores a resume using Google Gemini, providing insights into skills, ATS compatibility, and overall score.
 *
 * - analyzeResume - Analyzes the resume and returns the analysis.
 * - ResumeAnalysisInput - The input type for the analyzeResume function.
 * - ResumeAnalysisOutput - The return type for the analyzeResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeAnalysisInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "The resume file as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});

export type ResumeAnalysisInput = z.infer<typeof ResumeAnalysisInputSchema>;

const ResumeAnalysisOutputSchema = z.object({
  skills: z.array(z.string()).describe('List of skills extracted from the resume.'),
  atsCompatibilityScore: z
    .number()
    .describe('A score indicating the resume''s compatibility with Applicant Tracking Systems (ATS).'),
  overallScore: z.number().describe('An overall score for the resume.'),
  rewriteSuggestions: z.string().describe('Suggestions for improving the resume.'),
});

export type ResumeAnalysisOutput = z.infer<typeof ResumeAnalysisOutputSchema>;

export async function analyzeResume(input: ResumeAnalysisInput): Promise<ResumeAnalysisOutput> {
  return resumeAnalysisFlow(input);
}

const resumeAnalysisPrompt = ai.definePrompt({
  name: 'resumeAnalysisPrompt',
  input: {schema: ResumeAnalysisInputSchema},
  output: {schema: ResumeAnalysisOutputSchema},
  prompt: `You are a resume expert. Analyze the resume provided and extract the following information:

1.  A list of skills mentioned in the resume.
2.  An ATS compatibility score (out of 100) indicating how well the resume will perform in applicant tracking systems.
3.  An overall score (out of 100) for the resume.
4.  Rewrite suggestions for improving the resume.

Here is the resume:

{{media url=resumeDataUri}}

Please provide the output in JSON format.`,
});

const resumeAnalysisFlow = ai.defineFlow(
  {
    name: 'resumeAnalysisFlow',
    inputSchema: ResumeAnalysisInputSchema,
    outputSchema: ResumeAnalysisOutputSchema,
  },
  async input => {
    const {output} = await resumeAnalysisPrompt(input);
    return output!;
  }
);
