'use client';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const MapView = dynamic(() => import('@/components/map-view'), { 
  ssr: false 
});

export default function MapPage() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <header className="p-4 flex items-center gap-4 bg-background border-b z-10 shrink-0">
        <Link href="/" className="p-2">
            <ChevronLeft className="w-6 h-6 text-foreground" />
        </Link>
        <h1 className="text-lg font-bold">Map View</h1>
      </header>
      <main className="flex-grow relative">
        <MapView />
      </main>
    </div>
  );
}
