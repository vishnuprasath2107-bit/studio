import Link from 'next/link';
import { Fuel, LayoutDashboard, Calendar, ClipboardList, Settings, LogOut, ShieldCheck, Clock } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card/50 backdrop-blur-sm hidden md:flex flex-col">
        <div className="p-6 border-b border-border">
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
              F
            </div>
            <span className="text-xl font-headline font-bold text-foreground tracking-tight">FlowCNG</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">Menu</div>
          
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>
          
          <Link href="/booking" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
            <Calendar className="w-5 h-5" />
            <span>Book Refill</span>
          </Link>
          
          <Link href="/queue" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
            <Clock className="w-5 h-5" />
            <span>Live Queue</span>
          </Link>
          
          <Link href="/history" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
            <ClipboardList className="w-5 h-5" />
            <span>My Bookings</span>
          </Link>

          <div className="pt-6">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">Management</div>
            <Link href="/admin" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
              <ShieldCheck className="w-5 h-5" />
              <span>Admin Hub</span>
            </Link>
          </div>
        </nav>
        
        <div className="p-4 border-t border-border">
          <Link href="/login" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 border-b border-border bg-card/30 backdrop-blur-md flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-headline font-semibold text-foreground">Overview</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-medium text-foreground">Vishnu Thompson</span>
              <span className="text-xs text-muted-foreground">Premium Fleet</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-bold">
              VT
            </div>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {children}
        </div>
      </main>
    </div>
  );
}
