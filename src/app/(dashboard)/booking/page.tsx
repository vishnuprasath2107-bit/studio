'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarIcon, Clock, Sparkles, Loader2, CheckCircle, QrCode } from 'lucide-react';
import { suggestOptimalCngSlot, SuggestOptimalCngSlotOutput } from '@/ai/flows/suggest-optimal-cng-slot';
import { toast } from '@/hooks/use-toast';

export default function BookingPage() {
  const [loading, setLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<SuggestOptimalCngSlotOutput | null>(null);
  const [booked, setBooked] = useState(false);
  const [vehicleNumber, setVehicleNumber] = useState('');

  const handleAiPredict = async () => {
    setLoading(true);
    try {
      const result = await suggestOptimalCngSlot({
        stationId: 'st-001',
        requestedDate: new Date().toISOString().split('T')[0],
        availableTimeSlots: ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'],
        historicalLoadSummary: "Mornings are usually busy (8-10 AM), afternoons are moderate (1-4 PM), evenings are slow (6-8 PM).",
        currentQueueSnapshot: "Current queue length: 8 vehicles, estimated wait: 45 minutes."
      });
      setAiSuggestions(result);
      toast({ title: 'AI Predictions Ready', description: 'Recommended slots generated based on real-time load.' });
    } catch (error) {
      toast({ title: 'Prediction Failed', description: 'Unable to fetch AI suggestions. Using default slots.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = () => {
    if (!vehicleNumber) {
      toast({ title: 'Vehicle Required', description: 'Please enter a vehicle registration number.', variant: 'destructive' });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setBooked(true);
      toast({ title: 'Booking Successful', description: 'Your CNG refill slot has been secured.' });
    }, 1500);
  };

  if (booked) {
    return (
      <div className="max-w-md mx-auto space-y-8 py-12 text-center animate-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12" />
        </div>
        <h1 className="text-3xl font-headline font-bold">Refill Confirmed!</h1>
        <p className="text-muted-foreground">Vehicle: <span className="text-foreground font-bold">{vehicleNumber}</span></p>
        
        <Card className="bg-white p-6 inline-block mx-auto border-4 border-primary">
          <QrCode className="w-48 h-48 text-black" />
          <p className="mt-4 text-xs font-mono text-black uppercase tracking-widest">Q-ID: FLOW-9921-X</p>
        </Card>

        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-secondary/30 border border-border">
            <p className="text-sm text-muted-foreground">Queue Position</p>
            <p className="text-2xl font-bold">#21</p>
          </div>
          <Button asChild variant="outline" className="w-full">
            <a href="/dashboard">Return to Dashboard</a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-headline font-bold">Schedule a Refill</h1>
          <p className="text-muted-foreground">Choose a station and time or use AI to find the optimal window.</p>
        </div>
        <Button 
          onClick={handleAiPredict} 
          disabled={loading}
          variant="outline" 
          className="border-primary text-primary hover:bg-primary/10 gap-2 px-6 h-12 font-bold transition-all"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          Get AI Recommendation
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="font-headline text-lg">Booking Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="vehicle">Vehicle Number</Label>
                <Input 
                  id="vehicle" 
                  placeholder="e.g. ABC-1234" 
                  className="bg-secondary/20 h-12 text-lg" 
                  value={vehicleNumber}
                  onChange={(e) => setVehicleNumber(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Filling Date</Label>
                <div className="relative">
                  <Input id="date" type="date" className="bg-secondary/20 h-12 pl-12" defaultValue={new Date().toISOString().split('T')[0]} />
                  <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="font-headline text-lg">Station Selection</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3">
                {['Main Hub CNG', 'Highway Express', 'Central Square'].map((name, i) => (
                  <button key={name} className={`flex items-center justify-between p-4 rounded-xl border transition-all ${i === 0 ? 'bg-primary/10 border-primary text-primary' : 'bg-secondary/20 border-border hover:border-muted-foreground'}`}>
                    <span className="font-medium">{name}</span>
                    <span className="text-xs uppercase font-bold px-2 py-0.5 rounded bg-background">Active</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-card/50 border-border min-h-[400px]">
            <CardHeader>
              <CardTitle className="font-headline text-lg flex items-center gap-2">
                Available Time Slots
                {aiSuggestions && <span className="text-[10px] bg-primary text-white px-1.5 rounded-sm uppercase tracking-tighter">AI Optimized</span>}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {aiSuggestions ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    {aiSuggestions.suggestedSlots.map((slot) => (
                      <button 
                        key={slot.time} 
                        onClick={handleBooking}
                        className="group p-4 rounded-xl border border-primary/20 bg-primary/5 hover:bg-primary/20 transition-all text-left relative"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xl font-bold font-headline">{slot.time}</span>
                          <span className="text-[10px] font-bold text-accent px-1 rounded border border-accent/20">
                            SCORE: {slot.efficiencyScore}
                          </span>
                        </div>
                        <p className="text-[10px] text-muted-foreground">Est. Wait: {slot.estimatedWaitTimeMinutes}m</p>
                        <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-5 rounded-xl transition-opacity"></div>
                      </button>
                    ))}
                  </div>
                  <div className="p-4 rounded-lg bg-accent/5 border border-accent/20 text-xs text-accent leading-relaxed italic">
                    AI Analysis: {aiSuggestions.reasoning}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-3">
                  {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'].map((time) => (
                    <button 
                      key={time} 
                      onClick={handleBooking}
                      className="p-3 rounded-xl border border-border bg-secondary/10 hover:border-primary transition-all text-center font-medium"
                    >
                      {time}
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
          
          <Button onClick={handleBooking} disabled={loading} className="w-full h-14 text-lg font-bold shadow-2xl">
            {loading ? <Loader2 className="w-6 h-6 animate-spin mr-2" /> : "Confirm Immediate Slot"}
          </Button>
        </div>
      </div>
    </div>
  );
}