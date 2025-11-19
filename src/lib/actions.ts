'use server';

import {
  suggestRoutes,
  type SmartRouteInput,
  type SmartRouteOutput,
} from '@/ai/flows/smart-route-suggestions';

export async function getSmartRouteSuggestions(
  input: SmartRouteInput
): Promise<{ success: true; data: SmartRouteOutput } | { success: false; error: string }> {
  // In a real app, you might add authentication, validation, etc.
  try {
    // Add a small delay to simulate network latency and show loading state
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Use mock data for traffic to avoid API key requirements in this example
    const mockTrafficData = JSON.stringify({
      'New York to Boston': 'heavy',
      'Downtown to Airport': 'light',
    });
    
    const enrichedInput = {
      ...input,
      realTimeTrafficData: input.realTimeTrafficData || mockTrafficData,
    };

    const suggestions = await suggestRoutes(enrichedInput);
    return { success: true, data: suggestions };
  } catch (error) {
    console.error('Error getting smart route suggestions:', error);
    return { success: false, error: 'Failed to get suggestions. Please try again.' };
  }
}
