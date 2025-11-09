'use server';

/**
 * @fileOverview Generates MCQ interview questions based on a job role.
 *
 * - generateInterviewQuestions - A function that generates MCQ interview questions for a given role.
 * - GenerateQuestionsInput - The input type for the generateInterviewQuestions function.
 * - GenerateQuestionsOutput - The return type for the generateInterviewQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuestionsInputSchema = z.object({
  role: z.string().describe('The job role for which to generate MCQ interview questions.'),
});
export type GenerateQuestionsInput = z.infer<typeof GenerateQuestionsInputSchema>;

const GenerateQuestionsOutputSchema = z.object({
  questions: z.array(z.object({
    question: z.string().describe('The MCQ question text.'),
    options: z.array(z.string()).describe('An array of 4 options (A, B, C, D).'),
    correctAnswer: z.string().describe('The correct answer (A, B, C, or D).'),
  })).describe('A list of MCQ questions for the role.'),
});
export type GenerateQuestionsOutput = z.infer<typeof GenerateQuestionsOutputSchema>;

export async function generateInterviewQuestions(input: GenerateQuestionsInput): Promise<GenerateQuestionsOutput> {
  return generateQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuestionsPrompt',
  input: {schema: GenerateQuestionsInputSchema},
  output: {schema: GenerateQuestionsOutputSchema},
  prompt: `You are an expert interviewer. Generate 10 multiple-choice questions (MCQs) for the role of {{{role}}}. Each question should have 4 options (A, B, C, D) and one correct answer. The questions should cover a mix of technical, behavioral, and situational scenarios relevant to the role. Provide them in the specified JSON format.`,
});

const generateQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuestionsFlow',
    inputSchema: GenerateQuestionsInputSchema,
    outputSchema: GenerateQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
