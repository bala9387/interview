// src/ai/ai-mock-interviews.ts
'use server';

/**
 * @fileOverview A mock interview AI agent that conducts text-based interviews and provides feedback.
 *
 * - conductMockInterview - A function that handles the mock interview process.
 * - MockInterviewInput - The input type for the conductMockInterview function.
 * - MockInterviewOutput - The return type for the conductMockInterview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MockInterviewInputSchema = z.object({
  role: z.string().describe('The role the user is interviewing for.'),
  userResponses: z.array(z.string()).describe('An array of the user responses'),
  questions: z.array(z.string()).describe('An array of questions asked during the interview.'),
});
export type MockInterviewInput = z.infer<typeof MockInterviewInputSchema>;

const MockInterviewOutputSchema = z.object({
  overallFeedback: z.string().describe('Overall feedback on the interview.'),
  responseFeedback: z.array(z.string()).describe('Feedback on each response provided by the user.'),
  score: z.number().describe('A score for the interview between 0 and 100'),
});
export type MockInterviewOutput = z.infer<typeof MockInterviewOutputSchema>;

export async function conductMockInterview(input: MockInterviewInput): Promise<MockInterviewOutput> {
  return conductMockInterviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mockInterviewPrompt',
  input: {schema: MockInterviewInputSchema},
  output: {schema: MockInterviewOutputSchema},
  prompt: `You are an AI interview coach. Your job is to provide constructive feedback to job seekers so that they can improve their interviewing skills.

You will conduct a mock interview based on the following information:

Role: {{{role}}}

Here are the questions and answers from the interview:

{{#each questions}}
Question: {{{this}}}
Answer: {{{../userResponses.[@index]}}}
{{/each}}

Provide overall feedback on the interview as well as feedback on each response. Provide a score between 0 and 100.

Make sure the responseFeedback array is the same length as the userResponses array.
`,
});

const conductMockInterviewFlow = ai.defineFlow(
  {
    name: 'conductMockInterviewFlow',
    inputSchema: MockInterviewInputSchema,
    outputSchema: MockInterviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
