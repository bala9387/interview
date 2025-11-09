'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handleGenerateRoadmap } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Bot, Loader2, Link as LinkIcon, Clock } from 'lucide-react';
import type { GenerateRoadmapOutput } from '@/ai/flows/personalized-learning-roadmaps';
import Link from 'next/link';

const initialState = {
  message: '',
  data: null as GenerateRoadmapOutput | null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
      Generate Roadmap
    </Button>
  );
}

export default function PersonalizedRoadmapPage() {
  const [state, formAction] = useActionState(handleGenerateRoadmap, initialState);

  return (
    <div className="grid gap-8 md:grid-cols-3 p-4 sm:p-6 lg:p-8">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Create Your Roadmap</CardTitle>
            <CardDescription>Paste your resume and enter a target role to generate a personalized learning plan.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="resumeText">Your Resume (Plain Text)</Label>
                <Textarea id="resumeText" name="resumeText" rows={10} placeholder="Paste your full resume text here..." required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetRole">Target Role</Label>
                <Input id="targetRole" name="targetRole" placeholder="e.g., Senior Frontend Engineer" required />
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        <Card>
            <CardHeader>
                <CardTitle>Your Learning Roadmap</CardTitle>
                <CardDescription>
                    {state.data ? `Total estimated time: ${state.data.overallEstimatedTime}` : "Your generated plan will appear here."}
                </CardDescription>
            </CardHeader>
            <CardContent>
            {state.data ? (
                <Accordion type="single" collapsible className="w-full">
                    {state.data.roadmap.map((step, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger className="text-lg font-headline">
                                Step {index + 1}: {step.skill}
                            </AccordionTrigger>
                            <AccordionContent className="space-y-4">
                                <p className="text-muted-foreground">{step.description}</p>
                                <h4 className="font-semibold">Recommended Resources:</h4>
                                <ul className="space-y-3">
                                    {step.resources.map((resource, rIndex) => (
                                        <li key={rIndex} className="flex items-start gap-4">
                                            <LinkIcon className="h-5 w-5 mt-1 shrink-0 text-primary" />
                                            <div>
                                                <Link href={resource.url} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">{resource.title}</Link>
                                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                    <Badge variant="outline" className="capitalize">{resource.type}</Badge>
                                                    <div className="flex items-center gap-1">
                                                        <Clock className="h-3 w-3" />
                                                        <span>{resource.estimatedTime}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            ) : (
                <div className="flex h-full min-h-[400px] items-center justify-center">
                    <div className="text-center text-muted-foreground">
                        <Bot className="mx-auto h-12 w-12" />
                        <p className="mt-4">Your personalized roadmap awaits.</p>
                    </div>
              </div>
            )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
