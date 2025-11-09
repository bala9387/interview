import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export default function LearningHubPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Card className="flex h-full min-h-[60vh] items-center justify-center border-dashed">
          <div className="text-center text-muted-foreground">
              <BookOpen className="mx-auto h-16 w-16" />
              <h2 className="mt-6 text-2xl font-semibold font-headline text-foreground">
                  Learning Hub
              </h2>
              <p className="mt-2 max-w-sm mx-auto">
                  Access courses, lessons, and practice MCQs for various languages and tools. This feature is under construction.
              </p>
          </div>
      </Card>
    </div>
  );
}
