'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  ArrowRight,
  Bus,
  Car,
  MapPin,
  ChevronRight,
  Search,
  Building2,
  School,
  Calendar,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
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
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const searchSchema = z.object({
  from: z.string().min(1, 'Starting location is required.'),
  to: z.string().min(1, 'Destination is required.'),
});

type SearchFormValues = z.infer<typeof searchSchema>;

const heroImage = PlaceHolderImages.find((img) => img.id === 'bus-hero');

const popularDestinations = [
    { name: 'City Center', icon: Building2 },
    { name: 'Grand Central', icon: Bus },
    { name: 'Tech Park', icon: Building2 },
    { name: 'University Campus', icon: School },
    { name: 'JFK Airport', icon: MapPin },
    { name: 'Midtown Office', icon: Building2 },
];

export default function LandingPage() {
  const [isSearching, setIsSearching] = useState(false);
  const [searchComplete, setSearchComplete] = useState(false);
  const { toast } = useToast();

  const form = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      from: '',
      to: '',
    },
  });

  const onSubmit = (data: SearchFormValues) => {
    setIsSearching(true);
    setSearchComplete(false);
    console.log('Searching for services with:', data);
    // Simulate API call to find services
    setTimeout(() => {
      setIsSearching(false);
      setSearchComplete(true);
      toast({
        title: 'Services Found!',
        description: 'Please select a service to proceed with your booking.',
      });
    }, 1500);
  };
  
  const handleDestinationClick = (destination: string) => {
    form.setValue('to', destination);
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="relative h-72 w-full overflow-hidden rounded-lg">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center p-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Your Journey, Your Way
          </h1>
          <p className="mt-2 text-lg text-white/90 max-w-2xl">
            Enter your destination and let us handle the ride. For events, school, or office - we have you covered.
          </p>
        </div>
      </div>

      <Card className="lg:-mt-20 lg:mx-8 z-10 shadow-xl">
        <CardContent className="p-4 sm:p-6">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
            >
              <FormField
                control={form.control}
                name="from"
                render={({ field }) => (
                  <FormItem className="lg:col-span-2">
                    <FormLabel>Pickup Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 123 Main St, Your City" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="to"
                render={({ field }) => (
                  <FormItem className="lg:col-span-2">
                    <FormLabel>Drop-off Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Event, School, Office" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full h-10" disabled={isSearching}>
                <Search className="mr-2 h-4 w-4" />
                {isSearching ? 'Searching...' : 'Find Service'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {!isSearching && !searchComplete && (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">Popular Destinations</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {popularDestinations.map(dest => (
                    <button key={dest.name} onClick={() => handleDestinationClick(dest.name)} className="group text-center">
                        <div className="bg-muted hover:bg-primary/10 transition-colors rounded-lg flex items-center justify-center aspect-square mb-2">
                            <dest.icon className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                        <p className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors truncate">{dest.name}</p>
                    </button>
                ))}
            </div>
        </div>
      )}

      {(isSearching || searchComplete) && (
        <div className="space-y-4 pt-4">
          <h2 className="text-2xl font-bold tracking-tight">Available Services</h2>
          {isSearching ? (
             <div className="grid md:grid-cols-2 gap-6">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-48 w-full" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6 animate-in fade-in-50">
              <Card className="transition-all hover:shadow-lg">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg">
                           <Bus className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                            <CardTitle>Bus Service</CardTitle>
                            <CardDescription>Affordable and reliable public transport.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">Scheduled routes covering the entire city. Check for available buses to your destination.</p>
                </CardContent>
                <CardContent>
                    <Link href="/bus-booking" legacyBehavior>
                        <Button className="w-full">
                            View Bus Options <ChevronRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </CardContent>
              </Card>
               <Card className="transition-all hover:shadow-lg">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg">
                           <Car className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                            <CardTitle>Cab Service</CardTitle>
                            <CardDescription>Private and direct rides on your schedule.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">Book a personal cab for a comfortable and fast journey to your destination.</p>
                </CardContent>
                <CardContent>
                    <Link href="/cabs" legacyBehavior>
                        <Button className="w-full">
                            Book a Cab <ChevronRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
