'use server';
/**
 * @fileOverview A Genkit flow for suggesting optimal CNG filling time slots.
 *
 * - suggestOptimalCngSlot - A function that suggests efficient CNG slot times.
 * - SuggestOptimalCngSlotInput - The input type for the suggestOptimalCngSlot function.
 * - SuggestOptimalCngSlotOutput - The return type for the suggestOptimalCngSlot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOptimalCngSlotInputSchema = z.object({
  stationId: z.string().describe('The ID of the CNG station for which to suggest slots.'),
  requestedDate: z.string().describe('The date for which slot suggestions are requested (YYYY-MM-DD format).'),
  availableTimeSlots: z.array(z.string()).describe('An array of available time slots for the given date (e.g., ["08:00", "08:30", "09:00"]).'),
  historicalLoadSummary: z.string().describe('A summary of historical station load for the requested date, indicating typical busy and slow periods (e.g., "Mornings are usually busy (8-10 AM), afternoons are moderate (1-4 PM), evenings are slow (6-8 PM).").'),
  currentQueueSnapshot: z.string().describe('A snapshot of the current queue status at the station, if available (e.g., "Current queue length: 5 vehicles, estimated wait: 20 minutes.").'),
});
export type SuggestOptimalCngSlotInput = z.infer<typeof SuggestOptimalCngSlotInputSchema>;

const SuggestOptimalCngSlotOutputSchema = z.object({
  suggestedSlots: z.array(
    z.object({
      time: z.string().describe('The suggested time slot (HH:MM).'),
      efficiencyScore: z.number().describe('A score indicating the efficiency or low wait time of this slot (higher is better, range 1-100).'),
      estimatedWaitTimeMinutes: z.number().optional().describe('Estimated waiting time in minutes for this slot.'),
    })
  ).describe('An array of suggested optimal time slots, ordered by efficiency.'),
  reasoning: z.string().describe('Explanation for the suggested optimal time slots and how they were determined.'),
});
export type SuggestOptimalCngSlotOutput = z.infer<typeof SuggestOptimalCngSlotOutputSchema>;

export async function suggestOptimalCngSlot(input: SuggestOptimalCngSlotInput): Promise<SuggestOptimalCngSlotOutput> {
  return suggestOptimalCngSlotFlow(input);
}

const suggestOptimalCngSlotPrompt = ai.definePrompt({
  name: 'suggestOptimalCngSlotPrompt',
  input: {schema: SuggestOptimalCngSlotInputSchema},
  output: {schema: SuggestOptimalCngSlotOutputSchema},
  prompt: `You are an AI assistant specialized in optimizing CNG filling station schedules.
Your goal is to analyze provided data and suggest the most efficient time slots for booking a CNG refill, aiming to minimize user waiting times.

Here is the information:
- CNG Station ID: {{{stationId}}}
- Date for booking: {{{requestedDate}}}
- Available Time Slots: {{{JSON.stringify availableTimeSlots}}}
- Historical Load Summary for this date: {{{historicalLoadSummary}}}
- Current Queue Snapshot (if available): {{{currentQueueSnapshot}}}

Based on this data, provide an ordered list of suggested time slots from the 'Available Time Slots'. For each suggested slot, include an 'efficiencyScore' (1-100, higher is better for lower wait times) and optionally an 'estimatedWaitTimeMinutes'. Also, provide a brief 'reasoning' for your suggestions.

Consider historical patterns, current queue conditions, and the distribution of available slots to make the best recommendations.
`,
});

const suggestOptimalCngSlotFlow = ai.defineFlow(
  {
    name: 'suggestOptimalCngSlotFlow',
    inputSchema: SuggestOptimalCngSlotInputSchema,
    outputSchema: SuggestOptimalCngSlotOutputSchema,
  },
  async input => {
    const {output} = await suggestOptimalCngSlotPrompt(input);
    if (!output) {
      throw new Error('Failed to get output from prompt.');
    }
    return output;
  }
);
