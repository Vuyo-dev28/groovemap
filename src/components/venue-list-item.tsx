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
    <div className="flex items-center gap-4 p-3 rounded-lg bg-card border">
      <Image
        src={venue.image.url}
        alt={venue.name}
        width={64}
        height={64}
        className="w-16 h-16 rounded-lg object-cover"
        data-ai-hint={venue.image.hint}
      />
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold">{venue.name}</h4>
            <p className="text-sm text-muted-foreground">{venue.musicType}</p>
          </div>
          <div className="flex items-center gap-1 text-sm text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span>{venue.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
          <span>{venue.distance}</span>
          <span>{venue.entryFees}</span>
          <span className={activityColor}>{venue.activityLevel}</span>
        </div>
      </div>
    </div>
  );
}
