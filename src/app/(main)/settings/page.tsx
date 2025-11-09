import { Card } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Card className="flex h-full min-h-[60vh] items-center justify-center border-dashed">
          <div className="text-center text-muted-foreground">
              <Settings className="mx-auto h-16 w-16" />
              <h2 className="mt-6 text-2xl font-semibold font-headline text-foreground">
                  Settings
              </h2>
              <p className="mt-2 max-w-sm mx-auto">
                  Manage your account settings and preferences. This page is under construction.
              </p>
          </div>
      </Card>
    </div>
  );
}
