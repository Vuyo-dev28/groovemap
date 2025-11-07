import Image from 'next/image';
import type { Venue } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, MapPin, Check } from 'lucide-react';

type VenueListItemProps = {
  venue: Venue;
  isTopPick?: boolean;
};

export default function VenueListItem({ venue, isTopPick = false }: VenueListItemProps) {
  const activityColor =
    venue.activityLevel === 'Packed' ? 'text-red-500' :
    venue.activityLevel === 'High' ? 'text-orange-500' :
    venue.activityLevel === 'Moderate' ? 'text-yellow-500' :
    'text-green-500';

  return (
    <div className="flex items-center gap-4 p-3 rounded-lg bg-card border hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      <Image
        src={venue.image.url}
        alt={venue.name}
        width={80}
        height={80}
        className="w-20 h-20 rounded-lg object-cover"
        data-ai-hint={venue.image.hint}
      />
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold text-lg">{venue.name}</h4>
            <p className="text-sm text-muted-foreground">{venue.musicType}</p>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="font-semibold">{venue.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
          <span>{venue.distance}</span>
          <span className="font-medium">{venue.entryFees}</span>
          <span className={`font-semibold ${activityColor}`}>{venue.activityLevel}</span>
        </div>
      </div>
    </div>
  );
}
