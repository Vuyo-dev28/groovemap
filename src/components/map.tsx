'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import type { Venue } from '@/lib/types';
import Link from 'next/link';
import { useEffect, useState, memo } from 'react';

// Custom Icons
const createIcon = (color: string) => new L.DivIcon({
  html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" class="w-8 h-8 drop-shadow-lg"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,
  className: '',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const venueIcon = createIcon('#ff3b30');
const packedIcon = new L.DivIcon({
  html: `<div class="w-4 h-4 bg-orange-500 rounded-full border-2 border-background drop-shadow-lg"></div>`,
  className: '',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const userIcon = new L.DivIcon({
  html: `<div class="w-5 h-5 bg-blue-500 rounded-full border-2 border-white animate-pulse"></div>`,
  className: '',
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});


interface MapProps {
  venues: Venue[];
}

const LocationMarker = () => {
  const [position, setPosition] = useState<L.LatLng | null>(null);
  const map = useMap();

  useEffect(() => {
    map.locate().on("locationfound", function (e) {
      setPosition(e.latlng);
      map.flyTo(e.latlng, map.getZoom());
    });
  }, [map]);

  return position === null ? null : (
    <Marker position={position} icon={userIcon}>
      <Popup>You are here</Popup>
    </Marker>
  );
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
      style={{ height: '100%', width: '100%', backgroundColor: '#1c1c1e' }}
      className="map-container-dark"
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      <LocationMarker />
      {venues.map((venue) => {
        const icon = venue.activityLevel === 'Packed' ? packedIcon : venueIcon;
        return (
          <Marker key={venue.id} position={venue.position} icon={icon}>
            <Popup>
              <div className="p-1 text-foreground">
                <h3 className="font-bold text-lg text-foreground">{venue.name}</h3>
                <p className="text-muted-foreground">{venue.musicType}</p>
                <Link href={`/venue/${venue.id}`} className="text-primary hover:underline">
                  View Details
                </Link>
              </div>
            </Popup>
          </Marker>
        )
      })}
    </MapContainer>
  );
};

export default memo(Map);
