'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Bot, LineChart, Briefcase, BookOpen, Users } from 'lucide-react';

const features = [
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'Resume Analysis & Scoring',
    description: 'Get your resume scored by AI, with ATS optimization tips.',
  },
  {
    icon: <Briefcase className="h-8 w-8 text-primary" />,
    title: 'AI Mock Interviews',
    description: 'Practice text and voice interviews with an AI coach and get instant feedback.',
  },
  {
    icon: <LineChart className="h-8 w-8 text-primary" />,
    title: 'Personalized Learning Roadmaps',
    description: 'Custom learning paths to bridge your skill gaps for target roles.',
  },
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: 'Hiring Poster Analysis',
    description: 'Analyze job descriptions to find the best-fit opportunities for you.',
  },
];

export default function LandingPage() {
  const handleLearnMoreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Bot className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold font-headline">CareerAI</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 py-20 md:grid-cols-2 md:px-6 lg:py-32">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Supercharge Your Career with AI
            </h1>
            <p className="text-lg text-muted-foreground">
              CareerAI is your personal career companion, helping you land your dream job with AI-powered resume analysis, mock interviews, and personalized learning plans.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/dashboard">Start for Free</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#features" onClick={handleLearnMoreClick}>Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-80 w-full overflow-hidden rounded-lg shadow-2xl lg:h-96">
             <Image
              src="https://picsum.photos/seed/hero/1200/800"
              alt="Professionals collaborating"
              fill
              className="object-cover"
              data-ai-hint="professionals collaborating"
            />
          </div>
        </section>

        <section id="features" className="bg-secondary py-20 lg:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Everything You Need to Succeed
              </h2>
              <p className="mt-4 text-muted-foreground">
                From resume to interview, CareerAI provides the tools to put your best foot forward.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center">
                  <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      {feature.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="text-xl font-semibold font-headline">{feature.title}</h3>
                    <p className="mt-2 text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20 md:px-6 lg:py-24">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Ready to land your dream job?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Join thousands of professionals advancing their careers with AI.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/dashboard">Create Your Free Account</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <span className="font-bold">CareerAI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} CareerAI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
