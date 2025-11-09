'use server';

import { analyzeResume } from '@/ai/flows/resume-analysis-and-scoring';
import { analyzeHiringPoster } from '@/ai/flows/hiring-poster-analysis';
import { generateRoadmap } from '@/ai/flows/personalized-learning-roadmaps';
import { moderateSocialPost } from '@/ai/flows/social-post-moderation';
import { generateInterviewQuestions } from '@/ai/flows/interview-questions';
import { conductMockInterview } from '@/ai/ai-mock-interviews';
import { z } from 'zod';

const fileToDataURI = async (file: File) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  return `data:${file.type};base64,${buffer.toString('base64')}`;
};

// --- Resume Analysis ---
const resumeSchema = z.object({
  resume: z.instanceof(File).refine(file => file.size > 0, 'Resume is required.'),
});

export async function handleResumeAnalysis(prevState: any, formData: FormData) {
  try {
    const validatedFields = resumeSchema.safeParse({
      resume: formData.get('resume'),
    });

    if (!validatedFields.success) {
      return {
        message: 'Validation failed',
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { resume } = validatedFields.data;
    const resumeDataUri = await fileToDataURI(resume);

    const analysis = await analyzeResume({ resumeDataUri });

    return { message: 'Analysis successful', data: analysis };
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred.', data: null };
  }
}

// --- Poster Analysis ---
const posterSchema = z.object({
  poster: z.instanceof(File).refine(file => file.size > 0, 'Poster image is required.'),
});

export async function handlePosterAnalysis(prevState: any, formData: FormData) {
    try {
        const validatedFields = posterSchema.safeParse({
            poster: formData.get('poster'),
        });

        if (!validatedFields.success) {
            return {
                message: 'Validation failed',
                errors: validatedFields.error.flatten().fieldErrors,
            };
        }

        const { poster } = validatedFields.data;
        const fileDataUri = await fileToDataURI(poster);

        const analysis = await analyzeHiringPoster({ fileDataUri });

        return { message: 'Analysis successful', data: analysis };
    } catch (error) {
        console.error(error);
        return { message: 'An unexpected error occurred.', data: null };
    }
}


// --- Personalized Roadmap ---
const roadmapSchema = z.object({
  resumeText: z.string().min(1, 'Resume text is required.'),
  targetRole: z.string().min(1, 'Target role is required.'),
});

export async function handleGenerateRoadmap(prevState: any, formData: FormData) {
    try {
        const validatedFields = roadmapSchema.safeParse({
            resumeText: formData.get('resumeText'),
            targetRole: formData.get('targetRole'),
        });

        if (!validatedFields.success) {
            return {
                message: 'Validation failed',
                errors: validatedFields.error.flatten().fieldErrors,
            };
        }

        const { resumeText, targetRole } = validatedFields.data;
        const roadmap = await generateRoadmap({ resumeText, targetRole });

        return { message: 'Roadmap generated successfully.', data: roadmap };

    } catch (error) {
        console.error(error);
        return { message: 'An unexpected error occurred.', data: null };
    }
}

// --- Social Post Moderation ---
const socialPostSchema = z.object({
  content: z.string().min(1, 'Post content cannot be empty.'),
});

export async function handlePostModeration(prevState: any, formData: FormData) {
    try {
        const validatedFields = socialPostSchema.safeParse({
            content: formData.get('content'),
        });

        if (!validatedFields.success) {
            return {
                message: 'Validation failed',
                errors: validatedFields.error.flatten().fieldErrors,
            };
        }

        const { content } = validatedFields.data;
        const moderationResult = await moderateSocialPost({ content });

        if (!moderationResult.isAcceptable) {
            return {
                message: `Post rejected: ${moderationResult.reason}`,
                success: false,
            };
        }

        // In a real app, you would save the post to the database here.
        // For example: await db.collection('posts').add({ content, createdAt: new Date() });

        return { message: 'Post submitted successfully!', success: true, post: { content } };

    } catch (error) {
        console.error(error);
        return { message: 'An unexpected error occurred.', success: false };
    }
}

// --- Generate Interview Questions ---
const generateQuestionsSchema = z.object({
  role: z.string().min(1, 'Role is required.'),
});

export async function handleGenerateQuestions(prevState: any, formData: FormData) {
    try {
        const validatedFields = generateQuestionsSchema.safeParse({
            role: formData.get('role'),
        });

        if (!validatedFields.success) {
            return {
                message: 'Validation failed',
                errors: validatedFields.error.flatten().fieldErrors,
            };
        }

        const { role } = validatedFields.data;
        const questions = await generateInterviewQuestions({ role });

        return { message: 'Questions generated successfully.', data: questions };

    } catch (error) {
        console.error(error);
        return { message: 'An unexpected error occurred.', data: null };
    }
}

// --- Conduct Mock Interview ---
// This function is no longer used for MCQ interviews
export async function handleConductInterview(prevState: any, formData: FormData) {
    return { message: 'Not used for MCQ interviews', data: null };
}
