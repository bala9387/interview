import Link from "next/link";
import { Flame, Star, Activity } from "lucide-react";
import { CriChart } from "@/components/dashboard/cri-chart";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const recentActivities = [
    { type: 'Resume Score', result: '88/100', time: '10 min ago' },
    { type: 'Mock Interview', result: 'Passed', time: '1 hour ago' },
    { type: 'Course Completed', result: 'React Basics', time: '3 hours ago' },
    { type: 'New Badge Unlocked', result: 'Streak Keeper', time: '1 day ago' },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <CriChart />
        </div>
        <div className="space-y-6 lg:col-span-2">
          <div className="grid gap-6 sm:grid-cols-2">
            <StatCard 
              title="XP Points"
              value="1,250"
              icon={<Star className="h-4 w-4 text-muted-foreground" />}
              description="+20 since last week"
            />
            <StatCard 
              title="Daily Streak"
              value="14 Days"
              icon={<Flame className="h-4 w-4 text-muted-foreground" />}
              description="You're on fire!"
            />
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Recommended For You</CardTitle>
              <CardDescription>
                Your next steps to get closer to your dream job.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div>
                    <h4 className="font-semibold">Practice a Mock Interview</h4>
                    <p className="text-sm text-muted-foreground">Focus on Behavioral questions for a Product Manager role.</p>
                </div>
                <Button asChild>
                  <Link href="/mock-interview">Start Now</Link>
                </Button>
               </div>
               <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div>
                    <h4 className="font-semibold">Analyze a Job Poster</h4>
                    <p className="text-sm text-muted-foreground">See how you match up to a Senior SWE role at Google.</p>
                </div>
                <Button asChild>
                  <Link href="/poster-analyzer">Analyze</Link>
                </Button>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>A log of your recent achievements and activities on the platform.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Activity</TableHead>
                <TableHead>Result</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivities.map((activity, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium flex items-center gap-2">
                    <Activity className="h-4 w-4 text-muted-foreground"/> 
                    {activity.type}
                  </TableCell>
                  <TableCell>
                    <Badge variant={activity.result === "Passed" ? "default" : "secondary"}>{activity.result}</Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">{activity.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
