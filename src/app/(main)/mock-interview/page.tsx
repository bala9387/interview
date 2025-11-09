'use client';

import { useState, useActionState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Bot, Send, MessageSquare } from "lucide-react";
import { handleGenerateQuestions } from "@/lib/actions";

interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

interface Message {
  type: 'question' | 'answer' | 'feedback';
  content: string;
  question?: Question;
  selectedAnswer?: string;
}

export default function MockInterviewPage() {
  const [role, setRole] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [responses, setResponses] = useState<string[]>([]);
  const [currentResponse, setCurrentResponse] = useState('');
  const [conversation, setConversation] = useState<Message[]>([]);
  const [isInterviewStarted, setIsInterviewStarted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [score, setScore] = useState(0);

  const [generateState, generateAction, isGeneratingQuestions] = useActionState(handleGenerateQuestions, null);

  const startInterview = async () => {
    if (!role.trim()) return;

    setIsGenerating(true);
    try {
      const formData = new FormData();
      formData.append('role', role);

      const result = await handleGenerateQuestions(null, formData);
      if (result.data) {
        setQuestions(result.data.questions);
        setIsInterviewStarted(true);
        setConversation([{ type: 'question', content: result.data.questions[0].question, question: result.data.questions[0] }]);
      }
    } catch (error) {
      console.error('Error generating questions:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const submitResponse = () => {
    if (!currentResponse.trim()) return;

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = currentResponse === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    const newResponses = [...responses, currentResponse];
    setResponses(newResponses);
    setConversation(prev => [
      ...prev,
      { type: 'answer', content: `Your answer: ${currentResponse} ${isCorrect ? '(Correct!)' : `(Incorrect. Correct answer: ${currentQuestion.correctAnswer})`}`, selectedAnswer: currentResponse }
    ]);

    if (currentQuestionIndex < questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
      setConversation(prev => [
        ...prev,
        { type: 'question', content: questions[nextIndex].question, question: questions[nextIndex] }
      ]);
    } else {
      // Interview complete, show final score
      const finalScore = score + (isCorrect ? 1 : 0);
      setConversation(prev => [
        ...prev,
        { type: 'feedback', content: `Interview Complete!\n\nYour Score: ${finalScore}/10 (${Math.round((finalScore / 10) * 100)}%)\n\n${finalScore >= 7 ? 'Excellent performance!' : finalScore >= 5 ? 'Good job, keep practicing!' : 'Keep studying and try again!'}` }
      ]);
    }

    setCurrentResponse('');
  };

  const resetInterview = () => {
    setRole('');
    setCurrentQuestionIndex(0);
    setQuestions([]);
    setResponses([]);
    setCurrentResponse('');
    setConversation([]);
    setIsInterviewStarted(false);
    setScore(0);
  };

  if (!isInterviewStarted) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-6 w-6" />
              AI MCQ Mock Interviews
            </CardTitle>
            <CardDescription>
              Practice multiple-choice interviews with our AI coach. Enter a role to get started with 10 questions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="role">Job Role</Label>
              <Input
                id="role"
                placeholder="e.g., Software Engineer, Product Manager"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>
            <Button
              onClick={startInterview}
              disabled={!role.trim() || isGenerating}
              className="w-full"
            >
              {isGenerating ? 'Generating Questions...' : 'Start MCQ Interview'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Card className="max-w-4xl mx-auto h-[80vh] flex flex-col">
        <CardHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-6 w-6" />
              MCQ Mock Interview: {role}
            </CardTitle>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Score: {score}/{currentQuestionIndex + 1}
              </span>
              <Button variant="outline" onClick={resetInterview}>
                New Interview
              </Button>
            </div>
          </div>
          <CardDescription>
            Question {currentQuestionIndex + 1} of {questions.length}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col space-y-4 overflow-hidden">
          <div className="flex-1 overflow-y-auto space-y-4 p-4 border rounded-lg">
            {conversation.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.type === 'answer' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.type === 'question'
                      ? 'bg-blue-100 text-blue-900'
                      : message.type === 'answer'
                      ? message.selectedAnswer === message.question?.correctAnswer
                        ? 'bg-green-100 text-green-900'
                        : 'bg-red-100 text-red-900'
                      : 'bg-yellow-100 text-yellow-900'
                  }`}
                >
                  {message.type === 'question' && message.question ? (
                    <div>
                      <p className="whitespace-pre-wrap mb-2">{message.question.question}</p>
                      <div className="space-y-1">
                        {message.question.options.map((option, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <span className="font-semibold">{String.fromCharCode(65 + idx)}.</span>
                            <span>{option}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          {currentQuestionIndex < questions.length && (
            <div className="flex-shrink-0 space-y-2">
              <Label htmlFor="response">Your Answer (A, B, C, or D)</Label>
              <Input
                id="response"
                placeholder="Enter A, B, C, or D"
                value={currentResponse}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCurrentResponse(e.target.value.toUpperCase())}
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    submitResponse();
                  }
                }}
                maxLength={1}
              />
              <Button
                onClick={submitResponse}
                disabled={!currentResponse.trim() || !['A', 'B', 'C', 'D'].includes(currentResponse.toUpperCase())}
                className="w-full"
              >
                <Send className="h-4 w-4 mr-2" />
                Submit Answer
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
