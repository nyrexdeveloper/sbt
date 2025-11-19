'use client';

import { Bus, Car, Calendar, Clock, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { upcomingBookings, pastBookings } from '@/lib/data';
import { Separator } from '@/components/ui/separator';

type Booking = {
  id: string;
  type: 'Bus' | 'Cab';
  title: string;
  date: string;
  time: string;
  details: string;
  from: string;
  to: string;
};

function BookingCard({ booking }: { booking: Booking }) {
  const Icon = booking.type === 'Bus' ? Bus : Car;
  return (
    <Card className="transition-all hover:shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <CardTitle className="text-lg">{booking.title}</CardTitle>
                    <CardDescription>{booking.id}</CardDescription>
                </div>
            </div>
            <Badge variant={booking.type === 'Bus' ? 'default' : 'secondary'} className="capitalize">{booking.type.toLowerCase()}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center text-sm font-medium">
            <span>{booking.from}</span>
            <ArrowRight className="h-4 w-4 mx-2 text-muted-foreground"/>
            <span>{booking.to}</span>
        </div>
        <Separator />
        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{booking.date}</span>
            </div>
            <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{booking.time}</span>
            </div>
        </div>
        <p className="text-sm text-foreground/80">{booking.details}</p>
      </CardContent>
    </Card>
  );
}

function BookingsList({ bookings }: { bookings: Booking[] }) {
  if (bookings.length === 0) {
    return (
      <div className="mt-6 flex h-64 flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
        <p className="text-muted-foreground">No bookings found in this category.</p>
      </div>
    );
  }
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 pt-6">
      {bookings.map((booking) => (
        <BookingCard key={booking.id} booking={booking} />
      ))}
    </div>
  );
}

export default function BookingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">My Bookings</h1>
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming">
          <BookingsList bookings={upcomingBookings} />
        </TabsContent>
        <TabsContent value="past">
          <BookingsList bookings={pastBookings} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
