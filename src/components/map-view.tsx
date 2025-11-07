'use client';

import Map from '@/components/map';
import { venues } from '@/lib/data';

export default function MapView() {
  return <Map venues={venues} />;
}
