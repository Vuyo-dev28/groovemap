import Image from 'next/image';
import type { Venue } from '@/lib/types';
import { Star, Music } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type VenueCardProps = {
  venue: Venue;
  onSelect: (venue: Venue) => void;
};

export default function VenueCard({ venue, onSelect }: VenueCardProps) {
    const activityColor = 
        venue.activityLevel === 'Busy' ? 'text-red-400' :
        venue.activityLevel === 'Moderate' ? 'text-yellow-400' :
        'text-green-400';

  return (
    <Card 
        onClick={() => onSelect(venue)} 
        className="flex items-center p-3 space-x-4 cursor-pointer hover:bg-muted/50 transition-colors duration-200"
    >
        <Image 
            src={venue.image.url} 
            alt={`Image of ${venue.name}`} 
            data-ai-hint={venue.image.hint}
            width={80} 
            height={80} 
            className="rounded-md object-cover w-20 h-20"
        />
        <div className="flex-1">
            <h3 className="font-semibold">{venue.name}</h3>
            <div className="flex items-center text-sm text-muted-foreground mt-1">
                <Music className="w-3.5 h-3.5 mr-1.5" />
                <span>{venue.musicType}</span>
            </div>
            <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center text-sm">
                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-yellow-400" />
                    {venue.rating}
                </div>
                 <Badge variant="outline" className={`font-semibold ${activityColor} border-current`}>{venue.activityLevel}</Badge>
            </div>
        </div>
    </Card>
  );
}
