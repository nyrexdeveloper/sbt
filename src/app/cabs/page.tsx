'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { format } from 'date-fns';
import Image from 'next/image';
import {
  Car,
  CarFront,
  CarTaxiFront,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Users,
  Search,
  ChevronRight,
  CircleDollarSign
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { cabs } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const cabSchema = z.object({
  pickup: z.string().min(1, 'Pickup location is required.'),
  dropoff: z.string().min(1, 'Drop-off location is required.'),
  rideType: z.enum(['now', 'later']),
  date: z.date().optional(),
  time: z.string().optional(),
}).refine(data => {
    if (data.rideType === 'later') {
      return !!data.date && !!data.time;
    }
    return true;
}, {
    message: "Date and time are required for scheduled rides.",
    path: ['date'],
});

type CabFormValues = z.infer<typeof cabSchema>;

const cabMapImage = PlaceHolderImages.find((img) => img.id === 'cab-map');

const iconMap: { [key: string]: React.ElementType } = {
  Car,
  CarFront,
  CarTaxiFront,
};

export default function CabBookingPage() {
  const [isFinding, setIsFinding] = useState(false);
  const [foundCabs, setFoundCabs] = useState<typeof cabs | null>(null);
  const [selectedCab, setSelectedCab] = useState<number | null>(null);
  const { toast } = useToast();
  
  const form = useForm<CabFormValues>({
    resolver: zodResolver(cabSchema),
    defaultValues: {
      pickup: '',
      dropoff: '',
      rideType: 'now',
    },
  });

  const rideType = form.watch('rideType');

  const onSubmit = (data: CabFormValues) => {
    setIsFinding(true);
    setFoundCabs(null);
    setSelectedCab(null);
    console.log('Finding a ride with:', data);
    setTimeout(() => {
      setFoundCabs(cabs);
      setIsFinding(false);
    }, 1500);
  };
  
  const handleSelectCab = (id: number) => {
    setSelectedCab(id);
    const cab = cabs.find(c => c.id === id);
    toast({
        title: 'Cab Requested!',
        description: `Your ${cab?.type || 'ride'} is on the way.`,
    });
  }

  const selectedCabInfo = selectedCab !== null ? cabs.find(c => c.id === selectedCab) : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Book a Cab</h1>
        <Card>
          <CardHeader>
            <CardTitle>Find a Ride</CardTitle>
            <CardDescription>Enter your ride details to get started.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="pickup"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pickup Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 123 Main St" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="dropoff"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Drop-off Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Central Park" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="rideType"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Ride Time</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex space-x-4"
                        >
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="now" />
                            </FormControl>
                            <FormLabel className="font-normal">Ride Now</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="later" />
                            </FormControl>
                            <FormLabel className="font-normal">Schedule</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {rideType === 'later' && (
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Date</FormLabel>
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
                     <FormField
                      control={form.control}
                      name="time"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Time</FormLabel>
                           <FormControl>
                            <Input type="time" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
                <Button type="submit" className="w-full" disabled={isFinding}>
                  <Search className="mr-2 h-4 w-4" />
                  {isFinding ? 'Finding rides...' : 'Find a Ride'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        {isFinding && <div className="space-y-4 pt-4">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
        </div>}
        {foundCabs && (
            <div className="space-y-4 pt-4">
                <h2 className="text-xl font-semibold">Available Cabs</h2>
                {foundCabs.map(cab => {
                    const Icon = iconMap[cab.icon];
                    return (
                        <Card key={cab.id} className={cn("transition-all", selectedCab === cab.id ? "border-primary ring-2 ring-primary" : "hover:shadow-md")}>
                            <CardContent className="p-4 flex items-center gap-4">
                                <div className="bg-primary/10 p-3 rounded-lg">
                                  <Icon className="h-8 w-8 text-primary" />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="font-bold">{cab.type}</h3>
                                    <p className="text-sm text-muted-foreground">{cab.description}</p>
                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm mt-2">
                                        <div className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-muted-foreground" /> {cab.eta} min</div>
                                        <div className="flex items-center gap-1.5"><Users className="h-4 w-4 text-muted-foreground" /> {cab.capacity}</div>
                                        <div className="flex items-center gap-1.5 font-semibold"><CircleDollarSign className="h-4 w-4 text-muted-foreground" /> {cab.price.toFixed(2)}</div>
                                    </div>
                                </div>
                                <Button size="sm" variant="default" onClick={() => handleSelectCab(cab.id)} disabled={!!selectedCab}>
                                    {selectedCab === cab.id ? 'Requested' : 'Request'}
                                    {selectedCab !== cab.id && <ChevronRight className="h-4 w-4" />}
                                </Button>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        )}
      </div>

      <div className="lg:col-span-2">
        <Card className="h-[450px] lg:h-full">
          <CardContent className="p-2 h-full relative">
            <div className="relative w-full h-full rounded-md overflow-hidden flex items-center justify-center bg-muted">
              {cabMapImage ? (
                <Image
                  src={cabMapImage.imageUrl}
                  alt={cabMapImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={cabMapImage.imageHint}
                />
              ) : (
                <MapPin className="h-16 w-16 text-muted-foreground" />
              )}
               {selectedCabInfo && (
                <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-sm p-4 rounded-lg shadow-lg border animate-in fade-in-50 slide-in-from-bottom-5">
                    <h3 className="font-bold">Your ride is on the way!</h3>
                    <p className="text-sm text-muted-foreground">{selectedCabInfo.type} - {selectedCabInfo.eta} min ETA</p>
                </div>
               )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
