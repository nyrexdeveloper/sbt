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
  CalendarDays,
  Repeat,
  ShoppingBag,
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const searchSchema = z.object({
  from: z.string().min(1, 'Starting location is required.'),
  to: z.string().min(1, 'Destination is required.'),
  serviceType: z.enum(['one-time', 'daily']),
  purpose: z.enum(['school', 'office', 'event', 'other']),
  vehicleType: z.enum(['bus', 'car'], { required_error: 'Please select a vehicle type.' }),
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
      serviceType: 'one-time',
      purpose: 'other',
    },
  });

  const onSubmit = (data: SearchFormValues) => {
    setIsSearching(true);
    setSearchComplete(false);
    console.log('New Inquiry:', data);
    // Simulate API call for inquiry
    setTimeout(() => {
      setIsSearching(false);
      setSearchComplete(true); // We can reuse this state to show a confirmation
      toast({
        title: 'Inquiry Sent!',
        description:
          'Thank you for your inquiry. We will get back to you shortly.',
      });
      form.reset();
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
            Reliable and comfortable bus & cab services across India. For
            events, school, or office - we have you covered.
          </p>
        </div>
      </div>

      <Card className="lg:-mt-32 lg:mx-8 z-10 shadow-xl">
        <CardHeader>
          <CardTitle>Request a Service</CardTitle>
          <CardDescription>
            Tell us your needs, and we'll provide the best transportation
            solution.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="from"
                  render={({ field }) => (
                    <FormItem>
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
                    <FormItem>
                      <FormLabel>Drop-off Location</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Event, School, Office"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <FormField
                  control={form.control}
                  name="serviceType"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Service Type</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex gap-4 items-center pt-2"
                        >
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="one-time" />
                            </FormControl>
                            <FormLabel className="font-normal flex items-center gap-2">
                              <CalendarDays className="h-4 w-4" /> One Time
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="daily" />
                            </FormControl>
                            <FormLabel className="font-normal flex items-center gap-2">
                              <Repeat className="h-4 w-4" /> Daily
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="purpose"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Purpose of Travel</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a purpose" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="school">
                            <div className="flex items-center gap-2">
                              <School className="h-4 w-4" /> School
                            </div>
                          </SelectItem>
                          <SelectItem value="office">
                            <div className="flex items-center gap-2">
                              <Briefcase className="h-4 w-4" /> Office
                            </div>
                          </SelectItem>
                          <SelectItem value="event">
                            <div className="flex items-center gap-2">
                              <ShoppingBag className="h-4 w-4" /> Event
                            </div>
                          </SelectItem>
                          <SelectItem value="other">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4" /> Other
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="vehicleType"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Vehicle Type</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex gap-4 items-center pt-2"
                        >
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="bus" />
                            </FormControl>
                            <FormLabel className="font-normal flex items-center gap-2">
                              <Bus className="h-4 w-4" /> Bus
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="car" />
                            </FormControl>
                            <FormLabel className="font-normal flex items-center gap-2">
                              <Car className="h-4 w-4" /> Car
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                type="submit"
                className="w-full h-10"
                disabled={isSearching}
              >
                <Search className="mr-2 h-4 w-4" />
                {isSearching ? 'Sending Inquiry...' : 'Send Inquiry'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {searchComplete && (
        <div className="text-center p-8 border-dashed border-2 rounded-lg animate-in fade-in-50">
            <h2 className="text-2xl font-bold tracking-tight">Inquiry Received!</h2>
            <p className="text-muted-foreground mt-2">Our team will review your request and get in touch with you shortly with a quote.</p>
        </div>
      )}


      <section id="services" className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Comprehensive Travel Solutions
          </h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            Covering all of Pan India, we offer specialized transportation for
            every occasion.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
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
                  <p className="text-sm text-muted-foreground mt-2">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="testimonials" className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            What Our Clients Say
          </h2>
          <p className="mt-2 text-muted-foreground">
            Trusted by thousands of happy customers across India.
          </p>
        </div>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => {
            const image = PlaceHolderImages.find(
              (img) => img.id === testimonial.avatarId
            );
            return (
              <Card key={index} className="flex flex-col">
                <CardContent className="pt-6 flex-grow">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < testimonial.rating
                            ? 'text-accent fill-accent'
                            : 'text-muted-foreground/30'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-foreground/80 italic">
                    "{testimonial.quote}"
                  </p>
                </CardContent>
                <CardHeader className="pt-4 flex-row items-center gap-4">
                  <Avatar>
                    {image && (
                      <AvatarImage
                        src={image.imageUrl}
                        alt={testimonial.name}
                      />
                    )}
                    <AvatarFallback>
                      {testimonial.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-base">{testimonial.name}</CardTitle>
                    <CardDescription>{testimonial.location}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
