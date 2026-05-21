'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Download, QrCode } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { MOCK_BOOKINGS } from '@/lib/mock-data';

export default function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredBookings = MOCK_BOOKINGS.filter(b => 
    b.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExportCSV = () => {
    const headers = ['Reference', 'Vehicle', 'Date', 'Time', 'Status', 'Wait Time (Min)'];
    const rows = filteredBookings.map(b => [
      b.id,
      b.vehicleNumber,
      b.slotDate,
      b.slotTime,
      b.status,
      b.estimatedWaitMinutes
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `flowcng_history_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">Booking History</h1>
          <p className="text-muted-foreground">Review your past refills and download receipts.</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search vehicle or ID..." 
              className="pl-10 h-10 w-full md:w-64 bg-secondary/20" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="gap-2" onClick={handleExportCSV}>
            <Download className="w-4 h-4" /> Export CSV
          </Button>
        </div>
      </div>

      <Card className="bg-card border-border shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Reference</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Station</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Receipt</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBookings.map((booking) => (
                <TableRow key={booking.id} className="border-border hover:bg-secondary/20 transition-colors">
                  <TableCell className="font-mono text-xs text-primary font-bold">{booking.id}</TableCell>
                  <TableCell className="font-bold">{booking.vehicleNumber}</TableCell>
                  <TableCell className="text-muted-foreground">Main Hub Station</TableCell>
                  <TableCell>{booking.slotDate} • {booking.slotTime}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                      booking.status === 'Completed' 
                        ? "bg-green-500/10 text-green-500 border-green-500/20" 
                        : "bg-blue-500/10 text-blue-500 border-blue-500/20"
                    }>
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="gap-2 text-primary">
                      <QrCode className="w-4 h-4" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {filteredBookings.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-muted-foreground italic">
                    No matching bookings found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button variant="ghost" className="text-muted-foreground hover:text-primary font-bold">Load More Activity</Button>
      </div>
    </div>
  );
}