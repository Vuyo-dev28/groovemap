"use client";

import { useState } from 'react';
import type { Venue } from '@/lib/types';
import GrooveMap from '@/components/groove-map';
import VenueCard from '@/components/venue-card';
import VenueDetailsSheet from '@/components/venue-details-sheet';
import { ScrollArea } from '@/components/ui/scroll-area';

type ExploreSectionProps = {
  venues: Venue[];
};

export default function ExploreSection({ venues }: ExploreSectionProps) {
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);

  const handleSelectVenue = (venue: Venue) => {
    setSelectedVenue(venue);
  };

  const handleCloseSheet = () => {
    setSelectedVenue(null);
  };

  return (
    <>
      <div className="relative w-full h-[calc(100vh-20rem)] md:h-[600px] md:grid md:grid-cols-3 md:gap-6 rounded-lg overflow-hidden border">
        <div className="md:col-span-2 h-1/2 md:h-full w-full">
            <GrooveMap venues={venues} onMarkerClick={handleSelectVenue} />
        </div>
        <div className="md:col-span-1 h-1/2 md:h-full w-full bg-card">
            <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                    <h2 className="text-2xl font-bold tracking-tight text-primary-foreground/90 px-2">Explore Spots</h2>
                    {venues.map((venue) => (
                        <VenueCard key={venue.id} venue={venue} onSelect={handleSelectVenue} />
                    ))}
                </div>
            </ScrollArea>
        </div>
      </div>
      <VenueDetailsSheet venue={selectedVenue} open={!!selectedVenue} onClose={handleCloseSheet} />
    </>
  );
}
