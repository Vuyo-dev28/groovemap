"use client";

import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import type { Venue } from '@/lib/types';
import { Music } from 'lucide-react';

type GrooveMapProps = {
  venues: Venue[];
  onMarkerClick: (venue: Venue) => void;
};

export default function GrooveMap({ venues, onMarkerClick }: GrooveMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return <div className="flex items-center justify-center h-full bg-muted text-muted-foreground">Map requires API Key.</div>;
  }
  
  const defaultCenter = venues.length > 0 ? venues[0].position : { lat: 40.7128, lng: -74.0060 };

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={defaultCenter}
        defaultZoom={13}
        mapId="a3b0b8c0da3e1b2f"
        disableDefaultUI={true}
        gestureHandling={'greedy'}
      >
        {venues.map((venue) => (
          <AdvancedMarker
            key={venue.id}
            position={venue.position}
            onClick={() => onMarkerClick(venue)}
          >
            <button className="p-2 rounded-full bg-primary text-primary-foreground border-2 border-primary-foreground shadow-lg transform transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-accent">
                <Music className="w-5 h-5 drop-shadow-[0_0_3px_hsl(var(--accent))]"/>
            </button>
          </AdvancedMarker>
        ))}
      </Map>
    </APIProvider>
  );
}
