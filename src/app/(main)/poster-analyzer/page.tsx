'use client';

import { useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handlePosterAnalysis } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertTriangle, UploadCloud, Loader2 } from 'lucide-react';
import type { AnalyzeHiringPosterOutput } from '@/ai/flows/hiring-poster-analysis';

const initialState = {
  message: '',
  data: null as AnalyzeHiringPosterOutput | null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
      Analyze Poster
    </Button>
  );
}

export default function PosterAnalyzerPage() {
  const [state, formAction] = useActionState(handlePosterAnalysis, initialState);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-3 p-4 sm:p-6 lg:p-8">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Upload Job Poster</CardTitle>
            <CardDescription>Upload a job poster image (PNG, JPG) to extract key details.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="poster">Poster Image</Label>
                <Input id="poster" name="poster" type="file" accept="image/png, image/jpeg" required onChange={handleFileChange} />
                {preview && (
                  <div className="mt-2 aspect-video w-full overflow-hidden rounded-md border">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={preview} alt="Poster preview" className="h-full w-full object-contain" />
                  </div>
                )}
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
                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <h3 className="font-semibold text-lg">{state.data.roleTitle}</h3>
                        <p className="text-muted-foreground">Seniority: <Badge variant="outline">{state.data.seniority}</Badge></p>
                    </div>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader><CardTitle>Required Skills</CardTitle></CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    {state.data.extractedSkills.map((skill) => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                </CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle>Tools & Technologies</CardTitle></CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    {state.data.tools.map((tool) => <Badge key={tool} variant="secondary">{tool}</Badge>)}
                </CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle>Programming Languages</CardTitle></CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    {state.data.languages.map((lang) => <Badge key={lang} variant="secondary">{lang}</Badge>)}
                </CardContent>
            </Card>

          </div>
        ) : (
          <Card className="flex h-full min-h-[400px] items-center justify-center border-dashed">
            <div className="text-center text-muted-foreground">
              <UploadCloud className="mx-auto h-12 w-12" />
              <p className="mt-4">Extracted job details will appear here.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
