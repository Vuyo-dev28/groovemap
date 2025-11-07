"use client";

import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import type { Venue } from '@/lib/types';
import { Music } from 'lucide-react';
import { divIcon } from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';

type GrooveMapProps = {
  venues: Venue[];
  onMarkerClick: (venue: Venue) => void;
};

export default function GrooveMap({ venues, onMarkerClick }: GrooveMapProps) {
  const defaultCenter: [number, number] = venues.length > 0 
    ? [venues[0].position.lat, venues[0].position.lng] 
    : [40.7128, -74.0060];

  const createCustomIcon = () => {
    return divIcon({
      html: renderToStaticMarkup(
        <button className="p-2 rounded-full bg-primary text-primary-foreground border-2 border-primary-foreground shadow-lg transform transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-accent">
          <Music className="w-5 h-5 drop-shadow-[0_0_3px_hsl(var(--accent))]"/>
        </button>
      ),
      className: 'bg-transparent border-0',
      iconSize: [36, 36],
      iconAnchor: [18, 36],
    });
  };

  return (
    <MapContainer 
      center={defaultCenter} 
      zoom={13} 
      scrollWheelZoom={false} 
      className="h-full w-full"
      style={{ zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {venues.map((venue) => (
        <Marker
          key={venue.id}
          position={[venue.position.lat, venue.position.lng]}
          eventHandlers={{
            click: () => {
              onMarkerClick(venue);
            },
          }}
          icon={createCustomIcon()}
        />
      ))}
    </MapContainer>
  );
}
