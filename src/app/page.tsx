'use server';

import type { Venue } from '@/lib/types';
import { venues } from '@/lib/data';
import { Search, Flame, ListMusic, MapIcon, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import VenueListItem from '@/components/venue-list-item';
import { Button } from '@/components/ui/button';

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

      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50 h-24 flex justify-around items-center px-4 shadow-[0_-4px_16px_rgba(0,0,0,0.1)]">
        <Link href="/" className="flex flex-col items-center gap-1.5 text-primary">
          <ListMusic className="w-6 h-6" />
          <span className="text-xs font-medium">Explore</span>
        </Link>
        <Link href="/map" className="flex flex-col items-center gap-1 text-muted-foreground">
          <div className="p-4 bg-primary rounded-full -translate-y-4 shadow-lg shadow-primary/40">
            <MapIcon className="w-6 h-6 text-primary-foreground" />
          </div>
        </Link>
        <Link href="/profile" className="flex flex-col items-center gap-1.5 text-muted-foreground">
          <User className="w-6 h-6" />
          <span className="text-xs">Profile</span>
        </Link>
      </nav>
    </div>
  );
}
