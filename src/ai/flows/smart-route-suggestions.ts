'use server';

/**
 * @fileOverview An AI agent to suggest optimal bus routes and cab options based on user preferences and real-time traffic data.
 *
 * - suggestRoutes - A function that suggests optimal routes.
 * - SmartRouteInput - The input type for the suggestRoutes function.
 * - SmartRouteOutput - The return type for the suggestRoutes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartRouteInputSchema = z.object({
  startLocation: z.string().describe('The starting location for the route.'),
  endLocation: z.string().describe('The destination location for the route.'),
  travelDate: z.string().describe('The date of travel (YYYY-MM-DD).'),
  travelTime: z.string().describe('The desired time of travel (HH:MM).'),
  preferences: z
    .string()
    .optional()
    .describe(
      'Optional user preferences such as preferred mode of transport (bus, cab), price range, and acceptable travel time.'
    ),
  realTimeTrafficData: z
    .string()
    .optional()
    .describe('Real-time traffic data as a JSON string.'),
});
export type SmartRouteInput = z.infer<typeof SmartRouteInputSchema>;

const RouteOptionSchema = z.object({
  mode: z.string().describe('The mode of transport (bus, cab).'),
  routeDescription: z.string().describe('A description of the route.'),
  estimatedArrivalTime: z.string().describe('The estimated arrival time (HH:MM).'),
  estimatedCost: z.number().describe('The estimated cost of the route in USD.'),
  travelTimeMinutes: z.number().describe('The estimated travel time in minutes.'),
});

const SmartRouteOutputSchema = z.object({
  routeOptions: z.array(RouteOptionSchema).describe('An array of suggested route options.'),
  summary: z.string().describe('A summary of the suggested routes and why they are optimal.'),
});
export type SmartRouteOutput = z.infer<typeof SmartRouteOutputSchema>;

export async function suggestRoutes(input: SmartRouteInput): Promise<SmartRouteOutput> {
  return smartRouteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartRoutePrompt',
  input: {schema: SmartRouteInputSchema},
  output: {schema: SmartRouteOutputSchema},
  prompt: `You are a route planning expert that can suggest optimal bus routes and cab options based on user preferences and real-time traffic data.

  Suggest several route options based on the following information:

  Starting Location: {{{startLocation}}}
  Destination Location: {{{endLocation}}}
  Date of Travel: {{{travelDate}}}
  Time of Travel: {{{travelTime}}}
  User Preferences: {{{preferences}}}
  Real-time Traffic Data: {{{realTimeTrafficData}}}

  Each route option should include the mode of transport (bus, cab), a description of the route, the estimated arrival time (HH:MM), the estimated cost in USD, and the estimated travel time in minutes.
  The response should be formatted as a JSON object with a routeOptions array and a summary of the suggested routes and why they are optimal. Consider cost, travel time, and user preferences when determining the optimal routes.
  `,
});

const smartRouteFlow = ai.defineFlow(
  {
    name: 'smartRouteFlow',
    inputSchema: SmartRouteInputSchema,
    outputSchema: SmartRouteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
