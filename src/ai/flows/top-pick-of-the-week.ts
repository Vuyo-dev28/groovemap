'use server';
/**
 * @fileOverview An AI agent that selects the top pick of the week venue.
 *
 * - getTopPickOfTheWeek - A function that returns the top pick of the week venue.
 * - TopPickOfTheWeekInput - The input type for the getTopPickOfTheWeek function.
 * - TopPickOfTheWeekOutput - The return type for the getTopPickOfTheWeek function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TopPickOfTheWeekInputSchema = z.object({
  venues: z.array(
    z.object({
      name: z.string().describe('The name of the venue.'),
      musicType: z.string().describe('The type of music played at the venue.'),
      entryFees: z.string().describe('The entry fees for the venue.'),
      crowdVibes: z.string().describe('The crowd vibes at the venue.'),
      operatingHours: z.string().describe('The operating hours of the venue.'),
      rating: z.number().describe('The rating of the venue (0-5).'),
      activityLevel: z.string().describe('The current activity level of the venue (e.g., busy, moderate, quiet).'),
      userReviews: z.array(z.string()).describe('List of user reviews for this venue')
    })
  ).describe('A list of venues to choose from.'),
});
export type TopPickOfTheWeekInput = z.infer<typeof TopPickOfTheWeekInputSchema>;

const TopPickOfTheWeekOutputSchema = z.object({
  topPick: z.string().describe('The name of the top pick venue of the week, selected from the input venues.'),
  reason: z.string().describe('The reason why this venue was selected as the top pick of the week.. based on its activity level, user reviews and ratings')
});
export type TopPickOfTheWeekOutput = z.infer<typeof TopPickOfTheWeekOutputSchema>;

export async function getTopPickOfTheWeek(input: TopPickOfTheWeekInput): Promise<TopPickOfTheWeekOutput> {
  return topPickOfTheWeekFlow(input);
}

const prompt = ai.definePrompt({
  name: 'topPickOfTheWeekPrompt',
  input: {schema: TopPickOfTheWeekInputSchema},
  output: {schema: TopPickOfTheWeekOutputSchema},
  prompt: `Given the following list of venues, select the best "Top Pick of the Week" venue.

Venues:
{{#each venues}}
- Name: {{this.name}}
  - Music Type: {{this.musicType}}
  - Entry Fees: {{this.entryFees}}
  - Crowd Vibes: {{this.crowdVibes}}
  - Operating Hours: {{this.operatingHours}}
  - Rating: {{this.rating}}
  - Activity Level: {{this.activityLevel}}
  - User Reviews: {{this.userReviews}}
{{/each}}

Consider the venue's rating, activity level, and user reviews when making your selection. The top pick should be a trending spot that users shouldn't miss. Explain the reason why the top pick was picked as well.

Output should be a JSON object.
{
  "topPick": "The name of the top pick",
    "reason": "Why the venue was picked"
}
`,
});

const topPickOfTheWeekFlow = ai.defineFlow(
  {
    name: 'topPickOfTheWeekFlow',
    inputSchema: TopPickOfTheWeekInputSchema,
    outputSchema: TopPickOfTheWeekOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
