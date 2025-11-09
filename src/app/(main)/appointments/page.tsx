import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export default function AppointmentsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Card className="flex h-full min-h-[60vh] items-center justify-center border-dashed">
          <div className="text-center text-muted-foreground">
              <Calendar className="mx-auto h-16 w-16" />
              <h2 className="mt-6 text-2xl font-semibold font-headline text-foreground">
                  Appointment Booking
              </h2>
              <p className="mt-2 max-w-sm mx-auto">
                  Schedule mock interviews with peers, book sessions with mentors, and manage your calendar. Coming soon!
              </p>
          </div>
      </Card>
    </div>
  );
}
