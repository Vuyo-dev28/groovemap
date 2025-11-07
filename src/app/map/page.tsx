'use client';
import { Search, Send } from 'lucide-react';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import MapLegend from '@/components/map-legend';

const MapView = dynamic(() => import('@/components/map-view'), {
  ssr: false,
});

export default function MapPage() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <header className="p-4 flex justify-between items-center z-10 shrink-0">
        <h1 className="text-lg font-bold text-primary tracking-wider">GROOVE MAP</h1>
        <Button size="icon" variant="ghost">
          <Search className="w-6 h-6 text-foreground" />
        </Button>
      </header>
      <main className="flex-grow relative">
        <div className="absolute top-4 left-4 z-10">
          <MapLegend />
        </div>
        <MapView />
        <Button size="icon" className="absolute bottom-4 right-4 z-10 bg-card text-foreground rounded-full shadow-lg h-12 w-12">
          <Send className="w-6 h-6" />
        </Button>
      </main>
    </div>
  );
}
