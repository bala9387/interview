'use server';

/**
 * @fileOverview A personalized learning roadmap generator AI agent.
 *
 * - generateRoadmap - A function that handles the roadmap generation process.
 * - GenerateRoadmapInput - The input type for the generateRoadmap function.
 * - GenerateRoadmapOutput - The return type for the generateRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRoadmapInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the user\'s resume.'),
  targetRole: z.string().describe('The desired job role for the user.'),
});
export type GenerateRoadmapInput = z.infer<typeof GenerateRoadmapInputSchema>;

const LearningResourceSchema = z.object({
  title: z.string().describe('The title of the learning resource.'),
  url: z.string().url().describe('The URL of the learning resource.'),
  type: z.enum(['course', 'tutorial', 'documentation']).describe('The type of learning resource.'),
  estimatedTime: z.string().describe('The estimated time to complete the resource (e.g., 2 hours, 1 week).'),
});

const RoadmapStepSchema = z.object({
  skill: z.string().describe('The skill to be learned.'),
  description: z.string().describe('A brief description of the skill and why it is important for the target role.'),
  resources: z.array(LearningResourceSchema).describe('A list of recommended learning resources for this skill.'),
});

const GenerateRoadmapOutputSchema = z.object({
  roadmap: z.array(RoadmapStepSchema).describe('A list of steps in the learning roadmap.'),
  overallEstimatedTime: z.string().describe('The total estimated time to complete the entire roadmap.'),
});
export type GenerateRoadmapOutput = z.infer<typeof GenerateRoadmapOutputSchema>;

export async function generateRoadmap(input: GenerateRoadmapInput): Promise<GenerateRoadmapOutput> {
  return generateRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRoadmapPrompt',
  input: {schema: GenerateRoadmapInputSchema},
  output: {schema: GenerateRoadmapOutputSchema},
  prompt: `You are an AI career advisor specializing in creating personalized learning roadmaps.

  Based on the user's resume and their target role, you will generate a roadmap of skills to learn, along with recommended learning resources.

  Resume:
  {{resumeText}}

  Target Role:
  {{targetRole}}

  The roadmap should be a list of steps, where each step includes the skill to learn, a description of the skill and its importance for the target role, and a list of learning resources.

  Each learning resource should include the title, URL, type (course, tutorial, or documentation), and estimated time to complete.

  Include an overall estimated time to complete the entire roadmap.

  Ensure that the roadmap is tailored to the user's current skill level and the requirements of the target role.

  Output the roadmap in a structured JSON format.
  `,
});

const generateRoadmapFlow = ai.defineFlow(
  {
    name: 'generateRoadmapFlow',
    inputSchema: GenerateRoadmapInputSchema,
    outputSchema: GenerateRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
