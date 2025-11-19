'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { format } from 'date-fns';
import {
  ArrowRight,
  Bus,
  Calendar as CalendarIcon,
  ChevronRight,
  Clock,
  CircleDollarSign,
  Search,
} from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { buses } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const searchSchema = z.object({
  from: z.string().min(1, 'Starting location is required.'),
  to: z.string().min(1, 'Destination is required.'),
  date: z.date({
    required_error: 'A date is required.',
  }),
});

type SearchFormValues = z.infer<typeof searchSchema>;

const heroImage = PlaceHolderImages.find((img) => img.id === 'bus-hero');

export default function BusBookingPage() {
  const [searchResults, setSearchResults] = useState<typeof buses>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { toast } = useToast();

  const form = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      from: '',
      to: '',
      date: new Date(),
    },
  });

  const onSubmit = (data: SearchFormValues) => {
    setIsSearching(true);
    setSearchResults([]);
    console.log('Searching for buses with:', data);
    // Simulate API call
    setTimeout(() => {
      setSearchResults(buses);
      setIsSearching(false);
    }, 1500);
  };

  const handleBookNow = () => {
    toast({
      title: 'Booking Successful!',
      description: 'Your bus ticket has been booked. Check "My Bookings" for details.',
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="relative h-64 w-full overflow-hidden rounded-lg">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center p-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Find Your Next Bus Trip
          </h1>
          <p className="mt-2 text-lg text-white/90 max-w-2xl">
            Search, book, and travel with ease. Your journey starts here.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Search for Buses</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
            >
              <FormField
                control={form.control}
                name="from"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>From</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., New York" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="to"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>To</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Boston" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Departure Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? (
                              format(field.value, 'PPP')
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isSearching}>
                <Search className="mr-2 h-4 w-4" />
                {isSearching ? 'Searching...' : 'Search Buses'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {(isSearching || searchResults.length > 0) && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Available Buses</h2>
          {isSearching && (
            <>
              <Skeleton className="h-36 w-full" />
              <Skeleton className="h-36 w-full" />
              <Skeleton className="h-36 w-full" />
            </>
          )}
          {searchResults.map((bus) => (
            <Card
              key={bus.id}
              className="transition-all hover:shadow-lg"
            >
              <CardContent className="p-4 md:p-6">
                <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="bg-primary/10 p-3 rounded-lg">
                           <Bus className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                            <p className="font-bold text-lg">{bus.operator}</p>
                            <p className="text-sm text-muted-foreground">{bus.busType}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-6 text-center">
                        <div>
                            <p className="font-semibold text-lg">{bus.departureTime}</p>
                            <p className="text-xs text-muted-foreground">Departure</p>
                        </div>
                        <div className="flex flex-col items-center gap-0.5 text-muted-foreground">
                            <span className="text-xs">{bus.duration}</span>
                            <ArrowRight className="h-4 w-4" />
                        </div>
                        <div>
                            <p className="font-semibold text-lg">{bus.arrivalTime}</p>
                            <p className="text-xs text-muted-foreground">Arrival</p>
                        </div>
                    </div>
                    
                    <div className="flex md:flex-col items-center md:items-end gap-2 w-full md:w-auto justify-between">
                        <div className="text-xl font-bold text-right text-primary">
                            ${bus.price.toFixed(2)}
                        </div>
                        <Button variant="default" onClick={handleBookNow}>
                            Book Now <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
