'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { LayoutDashboard, Users, Activity, Settings, Power, Filter, Trash2, Edit } from 'lucide-react';

export default function AdminPage() {
  const [isLive, setIsLive] = useState(true);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold">Station Control Hub</h1>
          <p className="text-muted-foreground">Manage real-time operations for FlowCNG - Main Hub</p>
        </div>
        <div className="flex items-center gap-3 bg-card p-2 rounded-xl border border-border">
          <span className={`text-xs font-bold px-2 py-1 rounded ${isLive ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
            {isLive ? 'SYSTEM ONLINE' : 'SYSTEM PAUSED'}
          </span>
          <Switch checked={isLive} onCheckedChange={setIsLive} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="w-4 h-4" /> Active Bookings Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-headline">142</div>
            <p className="text-xs text-green-500 mt-1">+12% from yesterday</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Activity className="w-4 h-4" /> Average Wait Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-headline">18m 42s</div>
            <p className="text-xs text-yellow-500 mt-1">Slightly high load</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Settings className="w-4 h-4" /> Nozzle Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-headline">3 / 4</div>
            <p className="text-xs text-muted-foreground mt-1">One nozzle in maintenance</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <Card className="lg:col-span-3 bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline">Live Booking Queue</CardTitle>
              <CardDescription>Manage incoming refills and manual overrides.</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="w-4 h-4" /> Filter
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="w-[100px]">Queue #</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Slot Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[1, 2, 3, 4, 5].map((i) => (
                  <TableRow key={i} className="border-border hover:bg-secondary/20 transition-colors">
                    <TableCell className="font-bold">#{10 + i}</TableCell>
                    <TableCell>ABC-492{i}</TableCell>
                    <TableCell className="text-muted-foreground">User {i}</TableCell>
                    <TableCell>09:{15 + i * 5} AM</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={i === 1 ? "border-primary text-primary" : "border-muted-foreground text-muted-foreground"}>
                        {i === 1 ? 'Processing' : 'Pending'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="text-sm font-headline">Station Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border">
                <div className="flex items-center gap-2">
                  <Power className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium">Auto-Booking</span>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-medium">Predictive AI</span>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium">Manual Entry</span>
                </div>
                <Switch />
              </div>
              <Button className="w-full bg-destructive/10 text-destructive hover:bg-destructive hover:text-white border-destructive/20 h-12">
                Emergency Shutdown
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-primary/10 border-primary/20 shadow-lg p-6">
            <h4 className="text-sm font-headline font-bold mb-2">Daily Summary</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Successful Refills</span>
                <span className="font-bold">128</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Avg. Processing Time</span>
                <span className="font-bold">7.2m</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Cancellations</span>
                <span className="font-bold">4</span>
              </div>
            </div>
            <Button variant="link" className="px-0 h-auto mt-4 text-primary text-xs font-bold">Download Full Report</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}