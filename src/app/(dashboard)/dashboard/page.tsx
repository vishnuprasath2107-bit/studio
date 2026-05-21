import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Users, Zap, CheckCircle2, ArrowRight, Fuel } from 'lucide-react';
import Link from 'next/link';

export default function UserDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-headline font-bold text-foreground">Welcome back, Alex</h1>
        <p className="text-muted-foreground">Manage your CNG refills and track real-time station availability.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card/50 border-border hover:border-primary/50 transition-colors shadow-lg">
          <CardContent className="pt-6 flex flex-col items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Upcoming Booking</p>
              <h3 className="text-2xl font-headline font-bold">14:30 PM</h3>
              <p className="text-xs text-accent mt-1">Today @ Central Hub</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border hover:border-primary/50 transition-colors shadow-lg">
          <CardContent className="pt-6 flex flex-col items-start gap-4">
            <div className="p-3 rounded-xl bg-accent/10 text-accent">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Queue Position</p>
              <h3 className="text-2xl font-headline font-bold">#14</h3>
              <p className="text-xs text-muted-foreground mt-1">Estimated wait: 22m</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border hover:border-primary/50 transition-colors shadow-lg">
          <CardContent className="pt-6 flex flex-col items-start gap-4">
            <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Refills</p>
              <h3 className="text-2xl font-headline font-bold">48</h3>
              <p className="text-xs text-muted-foreground mt-1">This month</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border hover:border-primary/50 transition-colors shadow-lg">
          <CardContent className="pt-6 flex flex-col items-start gap-4">
            <div className="p-3 rounded-xl bg-yellow-500/10 text-yellow-500">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Efficiency Score</p>
              <h3 className="text-2xl font-headline font-bold">94%</h3>
              <p className="text-xs text-muted-foreground mt-1">Time saved vs manual</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-card/50 border-border shadow-xl">
          <CardHeader>
            <CardTitle className="font-headline">Recent Refill Activity</CardTitle>
            <CardDescription>Your last 5 filling transactions and their status.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/50">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-muted-foreground">
                      <Fuel className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">Main Hub Station</p>
                      <p className="text-xs text-muted-foreground">Oct {20 + i}, 2023 • 09:15 AM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-500 border border-green-500/20">
                      Completed
                    </span>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full border-dashed border-2 hover:border-primary hover:bg-primary/5 text-muted-foreground hover:text-primary h-12">
                <Link href="/history" className="w-full h-full flex items-center justify-center">
                  View All Transaction History
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary/5 border-primary/20 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Zap className="w-24 h-24 text-primary" />
          </div>
          <CardHeader>
            <CardTitle className="font-headline">AI Predictive Booking</CardTitle>
            <CardDescription className="text-primary/70">Our engine predicts the lowest wait times for you.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Based on historical data and real-time traffic, we suggest booking for <strong>Tuesday at 2:00 PM</strong> to save approximately <strong>35 minutes</strong>.
            </p>
            <Button asChild className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20 transition-all hover:translate-y-[-2px]">
              <Link href="/booking" className="flex items-center gap-2">
                Use AI Scheduler
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}