'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Fuel, Clock, ArrowRight, User, Timer, AlertCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function QueuePage() {
  const [serving, setServing] = useState(14);
  const [timeLeft, setTimeLeft] = useState(480); // 8 minutes in seconds
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 480);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">Live Queue Status</h1>
          <p className="text-muted-foreground">Main Road CNG Hub • Real-time processing monitor</p>
        </div>
        <Badge variant="outline" className="text-green-500 border-green-500/30 bg-green-500/5 px-4 py-1 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          Live Data Active
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Current Serving Card */}
        <Card className="bg-primary border-primary shadow-2xl text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Fuel className="w-32 h-32 rotate-12" />
          </div>
          <CardHeader>
            <CardTitle className="font-headline text-lg opacity-80">Currently Serving</CardTitle>
          </CardHeader>
          <CardContent className="pb-10 space-y-4">
            <div className="text-7xl font-headline font-bold tracking-tighter">#{serving}</div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold opacity-80">
                <span>Refill Progress</span>
                <span>{Math.round(((480 - timeLeft) / 480) * 100)}%</span>
              </div>
              <Progress value={((480 - timeLeft) / 480) * 100} className="h-2 bg-white/20" />
            </div>
            <div className="flex items-center gap-2 text-sm opacity-90">
              <Timer className="w-4 h-4" />
              <span>Est. time to next: <strong>{formatTime(timeLeft)}</strong></span>
            </div>
          </CardContent>
        </Card>

        {/* Queue Stats Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="bg-card/50 border-border">
            <CardContent className="pt-6 flex flex-col justify-between h-full">
              <div className="flex justify-between items-start">
                <div className="p-3 rounded-lg bg-secondary">
                  <User className="w-6 h-6 text-accent" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Vehicles Waiting</p>
                  <p className="text-3xl font-bold font-headline">28</p>
                </div>
              </div>
              <div className="mt-6 p-3 rounded-lg bg-accent/5 border border-accent/20 text-xs text-accent">
                Wait time increasing due to high local traffic.
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-border">
            <CardContent className="pt-6 flex flex-col justify-between h-full">
              <div className="flex justify-between items-start">
                <div className="p-3 rounded-lg bg-secondary">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Average Processing</p>
                  <p className="text-3xl font-bold font-headline">7.5m</p>
                </div>
              </div>
              <div className="mt-6 p-3 rounded-lg bg-primary/5 border border-primary/20 text-xs text-primary">
                Optimization score: 98% (Excellent efficiency)
              </div>
            </CardContent>
          </Card>

          <Card className="sm:col-span-2 bg-card/50 border-border flex items-center gap-4 p-4">
             <div className="p-2 rounded-full bg-yellow-500/10">
                <AlertCircle className="w-5 h-5 text-yellow-500" />
             </div>
             <p className="text-xs text-muted-foreground flex-1">
                <strong>Attention:</strong> Station B is offline for scheduled nozzle cleaning until 11:30 AM. Expected throughput decrease of 20%.
             </p>
          </Card>
        </div>
      </div>

      {/* Visual Queue Line */}
      <Card className="bg-card/50 border-border overflow-hidden">
        <CardHeader className="border-b border-border bg-secondary/20">
          <CardTitle className="font-headline text-lg">Virtual Queue Pipeline</CardTitle>
          <CardDescription>Live visualization of the next 10 vehicles in line.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="relative overflow-x-auto pb-6 pt-12 px-8 flex items-center gap-8 min-h-[250px] custom-scrollbar">
            {/* Current */}
            <div className="flex flex-col items-center gap-4 relative">
              <div className="w-24 h-24 rounded-2xl bg-primary shadow-[0_0_30px_rgba(45,91,255,0.4)] flex flex-col items-center justify-center border-2 border-white/20 animate-pulse">
                <span className="text-xs font-bold opacity-70">CURRENT</span>
                <span className="text-2xl font-bold">#{serving}</span>
              </div>
              <div className="text-center">
                <p className="text-xs font-bold">ABC-1234</p>
                <p className="text-[10px] text-muted-foreground">Refilling...</p>
              </div>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                <ArrowRight className="w-5 h-5 text-primary rotate-90" />
              </div>
            </div>

            <ArrowRight className="w-6 h-6 text-muted-foreground flex-shrink-0" />

            {/* Next ones */}
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="flex flex-col items-center gap-4 group flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-secondary border border-border group-hover:border-accent transition-colors flex flex-col items-center justify-center">
                  <span className="text-[10px] font-bold text-muted-foreground">WAITING</span>
                  <span className="text-xl font-bold">#{serving + i}</span>
                </div>
                <div className="text-center opacity-60 group-hover:opacity-100 transition-opacity">
                  <p className="text-xs font-bold">XYZ-{1000 + i}</p>
                  <p className="text-[10px] text-muted-foreground">Wait: {i * 8}m</p>
                </div>
              </div>
            ))}

            {/* End indicator */}
            <div className="flex-shrink-0 w-20 h-20 rounded-full border-2 border-dashed border-border flex items-center justify-center text-muted-foreground italic text-[10px] text-center p-2">
              +14 more in queue
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}