'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import "leaflet-defaulticon-compatibility";
import type { Venue } from '@/lib/types';
import Link from 'next/link';
import React from 'react';

interface MapProps {
  venues: Venue[];
}

const Map = ({ venues }: MapProps) => {
  if (!venues || venues.length === 0) {
    return <p>No venues to display on the map.</p>;
  }

  const center = venues[0]?.position || { lat: 40.7128, lng: -74.0060 }; // Default to NYC if no venues

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {venues.map((venue) => (
        <Marker key={venue.id} position={venue.position}>
          <Popup>
            <div className="text-foreground bg-background p-1 rounded-lg">
              <h3 className="font-bold text-lg">{venue.name}</h3>
              <p>{venue.musicType}</p>
              <Link href={`/venue/${venue.id}`} className="text-primary hover:underline">
                View Details
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default React.memo(Map);
