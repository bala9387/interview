'use client';

import { useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handleResumeAnalysis } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, CheckCircle, AlertTriangle, UploadCloud, Loader2 } from 'lucide-react';
import type { ResumeAnalysisOutput } from '@/ai/flows/resume-analysis-and-scoring';

const initialState = {
  message: '',
  data: null as ResumeAnalysisOutput | null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
      Analyze Resume
    </Button>
  );
}

export default function ResumeAnalyzerPage() {
  const [state, formAction] = useActionState(handleResumeAnalysis, initialState);
  const [fileName, setFileName] = useState('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
    } else {
      setFileName('');
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-3 p-4 sm:p-6 lg:p-8">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Upload Your Resume</CardTitle>
            <CardDescription>Upload your resume (PDF) to get an AI-powered analysis.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="resume">Resume File</Label>
                <Input id="resume" name="resume" type="file" accept=".pdf" required onChange={handleFileChange} />
                {fileName && <p className="text-sm text-muted-foreground">Selected: {fileName}</p>}
              </div>
              <SubmitButton />
              {state.message && !state.data && (
                 <div className="flex items-center gap-2 text-sm text-destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <p>{state.message}</p>
                 </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        {state.data ? (
          <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Analysis Results</CardTitle>
                        <Badge><CheckCircle className="mr-2 h-4 w-4" />Analysis Complete</Badge>
                    </div>
                </CardHeader>
                <CardContent className="grid gap-6 sm:grid-cols-2">
                    <div>
                        <Label>Overall Score</Label>
                        <div className="flex items-center gap-2">
                            <Progress value={state.data.overallScore} className="w-full" />
                            <span className="font-bold">{state.data.overallScore}%</span>
                        </div>
                    </div>
                    <div>
                        <Label>ATS Compatibility Score</Label>
                        <div className="flex items-center gap-2">
                            <Progress value={state.data.atsCompatibilityScore} className="w-full" />
                            <span className="font-bold">{state.data.atsCompatibilityScore}%</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Extracted Skills</CardTitle>
                    <CardDescription>Skills identified from your resume.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {state.data.skills.map((skill) => (
                            <Badge key={skill} variant="secondary">{skill}</Badge>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Lightbulb className="text-primary" />
                        Rewrite Suggestions
                    </CardTitle>
                    <CardDescription>AI-powered suggestions to improve your resume's impact.</CardDescription>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none text-foreground">
                    <p>{state.data.rewriteSuggestions}</p>
                </CardContent>
            </Card>

          </div>
        ) : (
          <Card className="flex h-full min-h-[400px] items-center justify-center border-dashed">
            <div className="text-center text-muted-foreground">
              <UploadCloud className="mx-auto h-12 w-12" />
              <p className="mt-4">Your analysis results will appear here.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
