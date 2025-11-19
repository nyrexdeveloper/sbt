'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import {
  AlertCircle,
  Bus,
  Car,
  Calendar as CalendarIcon,
  ChevronRight,
  Clock,
  CircleDollarSign,
  Lightbulb,
  Loader2,
  MapPin,
  Route,
  Zap,
} from 'lucide-react';
import type { SmartRouteInput, SmartRouteOutput } from '@/ai/flows/smart-route-suggestions';
import { getSmartRouteSuggestions } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

const routeSchema = z.object({
  startLocation: z.string().min(2, { message: 'Please enter a valid start location.' }),
  endLocation: z.string().min(2, { message: 'Please enter a valid end location.' }),
  travelDate: z.date({ required_error: 'Please select a date.' }),
  travelTime: z.string().min(1, { message: 'Please select a time.' }),
  preferences: z.string().optional(),
});

type RouteFormValues = z.infer<typeof routeSchema>;

export default function SmartRoutesPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<SmartRouteOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<RouteFormValues>({
    resolver: zodResolver(routeSchema),
    defaultValues: {
      startLocation: '',
      endLocation: '',
      travelDate: new Date(),
      travelTime: format(new Date(), 'HH:mm'),
      preferences: 'Fastest route preferred',
    },
  });

  async function onSubmit(values: RouteFormValues) {
    setLoading(true);
    setError(null);
    setResults(null);

    const input: SmartRouteInput = {
      ...values,
      travelDate: format(values.travelDate, 'yyyy-MM-dd'),
    };

    const response = await getSmartRouteSuggestions(input);

    if (response.success) {
      setResults(response.data);
    } else {
      setError(response.error);
    }
    setLoading(false);
  }

  const handleBookNow = (mode: string) => {
    toast({
      title: 'Booking Initiated!',
      description: `Your ${mode} has been requested. Please complete payment.`,
    });
  };

  const getModeIcon = (mode: string) => {
    if (mode.toLowerCase().includes('bus')) return <Bus className="h-6 w-6 text-primary" />;
    if (mode.toLowerCase().includes('cab')) return <Car className="h-6 w-6 text-primary" />;
    return <Route className="h-6 w-6 text-primary" />;
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                <Lightbulb className="h-8 w-8 text-accent" />
                Smart Route Suggestions
            </h1>
            <p className="text-muted-foreground mt-1">Let AI find the best route for you, considering time, cost, and preferences.</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Plan Your Trip</CardTitle>
          <CardDescription>Fill in your details and let our AI assistant find the best options.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="startLocation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Starting From</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Downtown, New York" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="endLocation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Going To</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., JFK Airport, New York" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                     <FormField
                        control={form.control}
                        name="travelDate"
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
                                    {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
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
                      name="travelTime"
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
                <FormField
                  control={form.control}
                  name="preferences"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferences (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., cheapest option, avoid traffic, AC required"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={loading} className="w-full md:w-auto">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
                {loading ? 'Finding Best Routes...' : 'Get Suggestions'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {loading && (
        <div className="space-y-6 pt-4">
            <Skeleton className="h-24 w-full" />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-64 w-full" />
            </div>
        </div>
      )}

      {error && (
         <Alert variant="destructive" className="mt-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {results && (
        <div className="space-y-6 animate-in fade-in-50 pt-4">
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary"/>
                    AI Summary & Recommendations
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm md:text-base text-foreground/90">{results.summary}</p>
            </CardContent>
          </Card>
          
          <h2 className="text-2xl font-bold tracking-tight">Suggested Routes</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.routeOptions.map((option, index) => (
              <Card key={index} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-3 rounded-lg">
                            {getModeIcon(option.mode)}
                        </div>
                        <div>
                            <CardTitle className="text-lg">{option.mode}</CardTitle>
                             <CardDescription>Option {index + 1}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-3 flex-grow">
                    <p className="text-sm text-muted-foreground h-16">{option.routeDescription}</p>
                    <Separator />
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground flex items-center gap-2"><Clock className="h-4 w-4" />Est. Travel Time</span>
                            <span className="font-medium">{option.travelTimeMinutes} mins</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground flex items-center gap-2"><MapPin className="h-4 w-4" />Est. Arrival</span>
                            <span className="font-medium">{option.estimatedArrivalTime}</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-muted-foreground flex items-center gap-2"><CircleDollarSign className="h-4 w-4" />Est. Cost</span>
                            <span className="font-medium">${option.estimatedCost.toFixed(2)}</span>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" onClick={() => handleBookNow(option.mode)}>
                        Book Now <ChevronRight className="h-4 w-4" />
                    </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
