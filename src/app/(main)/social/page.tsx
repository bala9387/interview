'use client';

import { useActionState, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { handlePostModeration } from '@/lib/actions';
import { useEffect, useRef } from 'react';
import { useToast } from "@/hooks/use-toast"

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MessageCircle, Heart, Share2, Plus, Loader2 } from 'lucide-react';

const initialPosts = [
    {
        author: { name: 'Jane Doe', handle: 'janedoe', avatar: 'https://picsum.photos/seed/p1/100/100', hint: 'woman portrait' },
        content: 'Just passed my AWS Certified Solutions Architect exam! Big thanks to the community for the support. #AWS #Certification',
        likes: 128,
        comments: 15,
        time: '2h',
    },
    {
        author: { name: 'John Smith', handle: 'johnsmith', avatar: 'https://picsum.photos/seed/p2/100/100', hint: 'man portrait' },
        content: 'Looking for a Senior React Developer for a remote position at a fast-growing startup. DM me for details! #React #Jobs #Hiring',
        likes: 72,
        comments: 8,
        time: '5h',
    },
];

const initialState = {
  message: '',
  success: false,
  post: null as {content: string} | null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Post
    </Button>
  );
}

export default function SocialPage() {
  const [state, formAction] = useActionState(handlePostModeration, initialState);
  const [open, setOpen] =  useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: "Success!",
          description: state.message,
        });
        setOpen(false);
        formRef.current?.reset();
      } else {
        toast({
          title: "Error",
          description: state.message,
          variant: "destructive",
        });
      }
    }
  }, [state, toast]);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-3xl mx-auto">
            <div className="flex justify-end mb-4">
                <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button><Plus className="mr-2 h-4 w-4" />Create Post</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                    <DialogTitle>Create a new post</DialogTitle>
                    <DialogDescription>
                        Share your thoughts, ask questions, or post a job opening.
                    </DialogDescription>
                    </DialogHeader>
                    <form action={formAction} ref={formRef} className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="content" className="text-right">
                        Content
                        </Label>
                        <Textarea id="content" name="content" className="col-span-3" placeholder="What's on your mind?" required/>
                    </div>
                    <DialogFooter>
                    <SubmitButton />
                    </DialogFooter>
                    </form>
                </DialogContent>
                </Dialog>
            </div>

            <div className="space-y-4">
                {initialPosts.map((post, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                            <Avatar>
                                <AvatarImage src={post.author.avatar} alt={post.author.name} data-ai-hint={post.author.hint} />
                                <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="w-full">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-baseline gap-2">
                                        <p className="font-semibold">{post.author.name}</p>
                                        <p className="text-sm text-muted-foreground">@{post.author.handle}</p>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{post.time}</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-wrap">{post.content}</p>
                        </CardContent>
                        <CardFooter className="flex justify-between border-t pt-4">
                            <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                                <MessageCircle className="h-4 w-4"/> {post.comments}
                            </Button>
                            <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                                <Heart className="h-4 w-4"/> {post.likes}
                            </Button>
                            <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                                <Share2 className="h-4 w-4"/> Share
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    </div>
  );
}
