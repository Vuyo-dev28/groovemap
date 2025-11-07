'use client';
import { venues } from '@/lib/data';
import type { Venue } from '@/lib/types';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Star, Clock, DollarSign, Users, MapPin, Share2, Send, ChevronLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function VenueDetailPage({ params }: { params: { id: string } }) {
  const venue: Venue | undefined = venues.find(v => v.id === params.id);

  if (!venue) {
    notFound();
  }

  const activityColor =
    venue.activityLevel === 'Packed' ? 'text-red-500' :
    venue.activityLevel === 'High' ? 'text-orange-500' :
    venue.activityLevel === 'Moderate' ? 'text-yellow-500' :
    'text-green-500';

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="relative h-60">
        <Image
          src={venue.image.url}
          alt={venue.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 p-4 flex flex-col justify-between">
          <Link href="/" className="absolute top-4 left-4 bg-black/50 rounded-full p-2 z-10">
            <ChevronLeft className="w-6 h-6 text-white" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white">{venue.name}</h1>
            <div className="flex items-center gap-2 text-white">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span>{venue.rating}</span>
              <span className="text-white/80">• {venue.distance}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6 pb-24">
        {venue.guestDJ && (
          <div className="bg-primary/10 text-primary p-3 rounded-lg text-center font-bold border border-primary/20">
            Guest DJ: {venue.guestDJ}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-card border p-4 rounded-lg">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Clock className="w-4 h-4" />
              <span>Hours</span>
            </div>
            <p className="font-semibold">{venue.operatingHours}</p>
          </div>
          <div className="bg-card border p-4 rounded-lg">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <DollarSign className="w-4 h-4" />
              <span>Entry Fee</span>
            </div>
            <p className="font-semibold">{venue.entryFees}</p>
          </div>
          <div className="bg-card border p-4 rounded-lg">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Users className="w-4 h-4" />
              <span>Crowd Level</span>
            </div>
            <p className={`font-semibold ${activityColor}`}>{venue.activityLevel}</p>
          </div>
          <div className="bg-card border p-4 rounded-lg">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Users className="w-4 h-4" />
              <span>Going Tonight</span>
            </div>
            <p className="font-semibold">{venue.imGoingCount} people</p>
          </div>
        </div>

        <div>
          <h2 className="text-muted-foreground mb-2">Music Type</h2>
          <div className="bg-card border p-4 rounded-lg font-semibold">
            {venue.musicType}
          </div>
        </div>

        <div>
          <h2 className="text-muted-foreground mb-2">Vibes</h2>
          <div className="flex flex-wrap gap-2">
            {venue.vibes.map((vibe) => (
              <Badge key={vibe} variant="outline" className="border-green-500/50 bg-green-500/10 text-green-700">
                {vibe}
              </Badge>
            ))}
          </div>
        </div>
        
        <div>
          <h2 className="text-muted-foreground mb-2">Location</h2>
          <div className="bg-card border p-4 rounded-lg flex items-center gap-2 font-semibold">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{venue.location}</span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-background/80 border-t p-4 flex gap-4 backdrop-blur-sm">
        <Button className="flex-1 bg-primary text-primary-foreground font-bold">
          <Users className="w-4 h-4 mr-2"/>
          I'm Going
        </Button>
        <Button size="icon" variant="secondary">
          <Share2 className="w-5 h-5" />
        </Button>
        <Button size="icon" variant="secondary">
          <Send className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
