'use client';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { venues } from '@/lib/data';

const Map = dynamic(() => import('@/components/map'), { 
  ssr: false 
});

export default function MapPage() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <header className="p-4 flex items-center gap-4 bg-card z-10">
        <Link href="/" className="p-2">
            <ChevronLeft className="w-6 h-6 text-foreground" />
        </Link>
        <h1 className="text-lg font-bold">Map View</h1>
      </header>
      <main className="flex-1 relative">
        <Map venues={venues} />
      </main>
    </div>
  );
}
