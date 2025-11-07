'use server';

import type { Venue } from '@/lib/types';
import { venues } from '@/lib/data';
import { Search, Flame } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import VenueListItem from '@/components/venue-list-item';

export default async function Home() {
  const topPickVenue = venues.reduce((prev, current) => (prev.rating > current.rating) ? prev : current);
  const otherVenues = venues.filter(v => v.id !== topPickVenue?.id);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <header className="p-4 flex justify-between items-center">
        <h1 className="text-sm font-bold tracking-widest text-primary">GROOVEFINDER</h1>
        <button>
          <Search className="w-6 h-6 text-foreground" />
        </button>
      </header>

      <main className="p-4 space-y-8 pb-24">
        {topPickVenue && (
          <Link href={`/venue/${topPickVenue.id}`} className="block">
            <div className="relative rounded-xl overflow-hidden h-64 shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <Image
                src={topPickVenue.image.url}
                alt={topPickVenue.name}
                fill
                className="object-cover"
                data-ai-hint={topPickVenue.image.hint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 flex flex-col justify-end">
                <Badge className="bg-primary text-primary-foreground w-fit mb-2 border-transparent">
                  <Star className="w-3 h-3 mr-1.5" />
                  Top Pick of the Week
                </Badge>
                <h2 className="text-3xl font-bold text-white tracking-tight">{topPickVenue.name}</h2>
                <p className="text-md text-white/90">{topPickVenue.musicType}</p>
              </div>
            </div>
          </Link>
        )}

        <section>
          <h3 className="text-xl font-bold flex items-center mb-4">
            <Flame className="w-5 h-5 mr-2 text-primary" />
            Trending Tonight
          </h3>
          <div className="space-y-3">
             {otherVenues.map(venue => (
                <Link href={`/venue/${venue.id}`} key={venue.id}>
                  <VenueListItem venue={venue} />
                </Link>
             ))}
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-background/90 border-t backdrop-blur-sm h-20 flex justify-around items-center px-4 shadow-[0_-4px_16px_rgba(0,0,0,0.05)]">
        <Link href="/" className="flex flex-col items-center gap-1 text-primary">
          <div className="p-3 bg-primary/10 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-list-music"><path d="M21 15V6"/><path d="M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/><path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/></svg>
          </div>
          <span className="text-xs font-medium">Explore</span>
        </Link>
        <Link href="/map" className="flex flex-col items-center gap-1 text-muted-foreground">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></svg>
          <span className="text-xs">Map</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 text-muted-foreground">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span className="text-xs">Profile</span>
        </Link>
      </nav>
    </div>
  );
}
