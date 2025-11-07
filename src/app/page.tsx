import { getTopPickOfTheWeek } from '@/ai/flows/top-pick-of-the-week';
import { venues } from '@/lib/data';
import type { Venue } from '@/lib/types';
import Header from '@/components/header';
import TopPickCard from '@/components/top-pick-card';
import ExploreSection from '@/components/explore-section';
import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

export default async function Home() {
  const topPickInput = {
    venues: venues.map((v) => ({
      name: v.name,
      musicType: v.musicType,
      entryFees: v.entryFees,
      crowdVibes: v.crowdVibes,
      operatingHours: v.operatingHours,
      rating: v.rating,
      activityLevel: v.activityLevel,
      userReviews: v.reviews.map(r => r.comment),
    })),
  };

  let topPickResult = null;
  let topPickVenue: Venue | undefined = undefined;
  let errorState = false;

  try {
    topPickResult = await getTopPickOfTheWeek(topPickInput);
    topPickVenue = venues.find(v => v.name === topPickResult.topPick);
    if (!topPickVenue) {
      // AI returned a name not in our list, fallback
      throw new Error("AI returned an unknown venue.");
    }
  } catch (error) {
    console.error("Failed to get Top Pick of the Week:", error instanceof Error ? error.message : error);
    errorState = true;
    // Fallback to the highest-rated venue
    topPickVenue = venues.reduce((prev, current) => (prev.rating > current.rating) ? prev : current);
    topPickResult = {
      topPick: topPickVenue.name,
      reason: "This spot is consistently a crowd favorite with top ratings. A sure bet for a great night out!"
    };
  }

  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY === 'YOUR_API_KEY_HERE') {
    return (
       <div className="flex flex-col min-h-screen bg-background text-foreground">
        <Header />
        <main className="flex-1 flex items-center justify-center w-full px-4">
          <Card className="max-w-md w-full">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center gap-4">
                <AlertCircle className="w-12 h-12 text-destructive" />
                <h2 className="text-xl font-semibold">Configuration Needed</h2>
                <p className="text-muted-foreground">
                  Please add your Google Maps API key to the <code className="bg-muted px-1 py-0.5 rounded-sm">.env.local</code> file to use GrooveFinder.
                </p>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 flex flex-col items-center w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="w-full max-w-7xl mx-auto space-y-8">
          {topPickVenue && topPickResult && (
            <TopPickCard venue={topPickVenue} reason={topPickResult.reason} isFallback={errorState} />
          )}
          <ExploreSection venues={venues} />
        </div>
      </main>
    </div>
  );
}
