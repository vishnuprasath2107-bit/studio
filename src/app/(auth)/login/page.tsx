import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Fuel, Lock, Mail } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full -z-10"></div>
      
      <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in-95 duration-700">
        <div className="flex flex-col items-center gap-2 mb-8">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/30">
              F
            </div>
            <span className="text-2xl font-headline font-bold tracking-tight">FlowCNG</span>
          </Link>
          <h1 className="text-2xl font-headline font-bold">Welcome Back</h1>
          <p className="text-muted-foreground text-sm">Secure access to your fleet dashboard</p>
        </div>

        <Card className="bg-card/50 border-border backdrop-blur-md shadow-2xl">
          <CardHeader>
            <CardTitle className="text-lg font-headline">Account Login</CardTitle>
            <CardDescription>Enter your credentials to manage your bookings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Work Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="email" type="email" placeholder="name@company.com" className="bg-secondary/20 pl-10 h-12" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="password" type="password" className="bg-secondary/20 pl-10 h-12" />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button asChild className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20">
              <Link href="/dashboard">Sign In to Dashboard</Link>
            </Button>
            <div className="text-center text-sm text-muted-foreground">
              Don't have an account? <Link href="/register" className="text-primary hover:underline font-bold">Contact Station Support</Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}