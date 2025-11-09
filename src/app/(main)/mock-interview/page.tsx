import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot } from "lucide-react";

export default function MockInterviewPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Card className="flex h-full min-h-[60vh] items-center justify-center border-dashed">
          <div className="text-center text-muted-foreground">
              <Bot className="mx-auto h-16 w-16" />
              <h2 className="mt-6 text-2xl font-semibold font-headline text-foreground">
                  AI Mock Interviews
              </h2>
              <p className="mt-2 max-w-sm mx-auto">
                  Practice text and voice-based interviews with our AI coach. This feature is coming soon!
              </p>
          </div>
      </Card>
    </div>
  );
}
