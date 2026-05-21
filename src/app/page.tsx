import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Fuel, ArrowRight, Zap, ShieldCheck, Clock, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="h-20 border-b border-border bg-background/50 backdrop-blur-xl fixed top-0 w-full z-50 flex items-center justify-between px-8 md:px-16">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
            F
          </div>
          <span className="text-xl font-headline font-bold tracking-tight">FlowCNG</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#how-it-works" className="hover:text-primary transition-colors">How it works</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Enterprise</Link>
        </div>
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild className="bg-primary hover:bg-primary/90 text-white font-bold px-6 rounded-full shadow-lg shadow-primary/20">
            <Link href="/booking">Book a Slot</Link>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-8 md:px-16 flex flex-col items-center text-center relative overflow-hidden">
        {/* Abstract shapes for background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 blur-[120px] rounded-full -z-10"></div>
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-accent/5 blur-[120px] rounded-full -z-10"></div>
        
        <Badge className="mb-6 py-1.5 px-4 bg-primary/10 text-primary border-primary/20 font-bold uppercase tracking-widest text-[10px]">
          Revolutionizing CNG Distribution
        </Badge>
        <h1 className="text-5xl md:text-7xl font-headline font-bold text-foreground max-w-4xl leading-[1.1] mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
          The Smart Way to <span className="text-primary italic">Fuel Your Fleet</span> Without the Wait
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
          FlowCNG uses AI-powered predictive scheduling to minimize queues and maximize your operational uptime. Get live updates and secure your slot in seconds.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-200">
          <Button asChild size="lg" className="h-16 px-10 text-lg font-bold bg-primary hover:bg-primary/90 rounded-2xl shadow-2xl shadow-primary/20">
            <Link href="/booking">
              Start Booking Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-16 px-10 text-lg font-bold border-2 rounded-2xl">
            <Link href="/queue">View Live Queue</Link>
          </Button>
        </div>

        {/* Hero Visual Mockup */}
        <div className="mt-20 w-full max-w-5xl rounded-3xl border border-border bg-card/40 backdrop-blur-sm p-4 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
          <div className="aspect-[16/9] rounded-2xl bg-gradient-to-br from-secondary to-background border border-border flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="h-full w-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_100%)] from-primary/20"></div>
            </div>
            <div className="text-center space-y-4">
              <Zap className="w-16 h-16 text-primary mx-auto pulse-indigo" />
              <div className="space-y-1">
                <p className="font-headline font-bold text-2xl">Interactive Dashboard</p>
                <p className="text-muted-foreground">Real-time stats, AI scheduling, and queue visualization.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Social Proof */}
      <section className="py-20 bg-secondary/20 border-y border-border px-8 md:px-16 grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { label: 'Wait Time Reduction', value: '65%' },
          { label: 'Active Stations', value: '1,200+' },
          { label: 'Daily Bookings', value: '45k+' },
          { label: 'Uptime', value: '99.9%' },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl md:text-5xl font-headline font-bold text-primary mb-2">{stat.value}</p>
            <p className="text-xs md:text-sm font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Feature Section */}
      <section id="features" className="py-32 px-8 md:px-16 bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-3xl md:text-5xl font-headline font-bold mb-6">Built for Efficiency</h2>
            <p className="text-muted-foreground max-w-xl text-lg">We've combined deep tech with smart logistics to solve the CNG queuing crisis once and for all.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                title: 'AI Scheduling', 
                desc: 'GenAI predicts load peaks and suggests slots that save you an average of 30 mins per refill.', 
                icon: Zap 
              },
              { 
                title: 'Live Visualization', 
                desc: 'See exactly where your vehicle is in the virtual line with real-time countdowns.', 
                icon: Clock 
              },
              { 
                title: 'Secure Fleet Access', 
                desc: 'Manage multiple vehicles and drivers from a single unified administrative dashboard.', 
                icon: ShieldCheck 
              },
              { 
                title: 'QR Verification', 
                desc: 'No more paperwork. Use secure QR receipts for instant check-in at the station nozzle.', 
                icon: Fuel 
              },
              { 
                title: 'Queue Balancing', 
                desc: 'Our system automatically shifts demand from overloaded stations to underutilized ones.', 
                icon: Users 
              },
              { 
                title: 'Real-time Alerts', 
                desc: 'Get notified via SMS or app as your turn approaches so you never miss a slot.', 
                icon: Activity 
              },
            ].map((f) => (
              <div key={f.title} className="p-8 rounded-3xl bg-card/40 border border-border hover:border-primary transition-all group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-headline font-bold mb-4">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="py-20 px-8 md:px-16 bg-card border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
                F
              </div>
              <span className="text-xl font-headline font-bold tracking-tight">FlowCNG</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs">
              Optimizing the world's energy logistics, one slot at a time. © 2023 FlowCNG Inc.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-10 text-sm font-bold text-muted-foreground uppercase tracking-widest">
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="#" className="hover:text-primary transition-colors">API Docs</Link>
            <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>
      {children}
    </div>
  );
}

function Activity({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    </svg>
  );
}