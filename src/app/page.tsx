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
  Heart,
  Briefcase,
  Star,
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
import { testimonials, services } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const searchSchema = z.object({
  from: z.string().min(1, 'Starting location is required.'),
  to: z.string().min(1, 'Destination is required.'),
});

type SearchFormValues = z.infer<typeof searchSchema>;

const heroImage = PlaceHolderImages.find((img) => img.id === 'bus-hero');

const serviceIcons: { [key: string]: React.ElementType } = {
  School,
  Briefcase,
  Building2,
  Heart,
};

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
  
  return (
    <div className="flex flex-col gap-12 md:gap-16">
      <div className="relative h-80 w-full overflow-hidden rounded-lg">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-center p-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            Your Journey, Our Commitment
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90 max-w-3xl">
            Reliable and comfortable bus & cab services across India. For events, school, or office - we have you covered.
          </p>
        </div>
      </div>

      <Card className="lg:-mt-32 lg:mx-8 z-10 shadow-xl">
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
                      <Input placeholder="e.g., Mumbai" {...field} />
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

      {(isSearching || searchComplete) && (
        <div className="space-y-4 pt-4">
          <h2 className="text-3xl font-bold tracking-tight text-center">Available Services</h2>
          {isSearching ? (
             <div className="grid md:grid-cols-2 gap-6 pt-6">
                <Skeleton className="h-52 w-full" />
                <Skeleton className="h-52 w-full" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6 animate-in fade-in-50 pt-6">
              <Card className="transition-all hover:shadow-lg flex flex-col">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg">
                           <Bus className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                            <CardTitle>Bus Service</CardTitle>
                            <CardDescription>Affordable and reliable transport for groups.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm">Scheduled routes and charter services covering the entire nation. Check for available buses to your destination.</p>
                </CardContent>
                <CardContent>
                    <Link href="/bookings" legacyBehavior>
                        <Button className="w-full">
                            View Bus Options <ChevronRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </CardContent>
              </Card>
               <Card className="transition-all hover:shadow-lg flex flex-col">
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
                <CardContent className="flex-grow">
                  <p className="text-sm">Book a personal cab for a comfortable and fast journey to your destination, anytime, anywhere.</p>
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

      <section id="services" className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">Comprehensive Travel Solutions</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            Covering all of Pan India, we offer specialized transportation for every occasion.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(service => {
            const Icon = serviceIcons[service.icon];
            return (
              <Card key={service.title} className="text-center">
                <CardHeader className="items-center">
                  <div className="bg-primary/10 p-4 rounded-full">
                    {Icon && <Icon className="h-8 w-8 text-primary" />}
                  </div>
                </CardHeader>
                <CardContent>
                  <h3 className="text-lg font-bold">{service.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <section id="testimonials" className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">What Our Clients Say</h2>
          <p className="mt-2 text-muted-foreground">Trusted by thousands of happy customers across India.</p>
        </div>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => {
            const image = PlaceHolderImages.find(img => img.id === testimonial.avatarId);
            return (
              <Card key={index} className="flex flex-col">
                <CardContent className="pt-6 flex-grow">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-5 w-5 ${i < testimonial.rating ? 'text-accent fill-accent' : 'text-muted-foreground/30'}`} />
                    ))}
                  </div>
                  <p className="text-foreground/80 italic">"{testimonial.quote}"</p>
                </CardContent>
                <CardHeader className="pt-4 flex-row items-center gap-4">
                  <Avatar>
                    {image && <AvatarImage src={image.imageUrl} alt={testimonial.name} />}
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-base">{testimonial.name}</CardTitle>
                    <CardDescription>{testimonial.location}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </section>
    </div>
  );
}
