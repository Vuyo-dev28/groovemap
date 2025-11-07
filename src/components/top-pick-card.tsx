import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Venue } from '@/lib/types';
import { Star, Zap } from 'lucide-react';

type TopPickCardProps = {
  venue: Venue;
  reason: string;
  isFallback?: boolean;
};

export default function TopPickCard({ venue, reason, isFallback = false }: TopPickCardProps) {
  return (
    <section aria-labelledby="top-pick-heading">
      <Card className="overflow-hidden border-primary/50 shadow-lg shadow-primary/10">
        <div className="md:flex">
          <div className="md:flex-shrink-0">
            <Image
              src={venue.image.url}
              alt={`Image of ${venue.name}`}
              data-ai-hint={venue.image.hint}
              width={400}
              height={400}
              className="h-64 w-full object-cover md:h-full md:w-64"
            />
          </div>
          <div className="p-6 flex flex-col justify-center">
             <div className="flex items-center gap-3 mb-2">
                <Badge variant="outline" className="border-accent text-accent">
                    <Zap className="w-3.5 h-3.5 mr-1 -ml-1 drop-shadow-[0_0_4px_hsl(var(--accent))]" />
                    Top Pick of the Week
                </Badge>
                {isFallback && <Badge variant="secondary">Highest Rated</Badge>}
            </div>
            <CardHeader className="p-0">
              <CardTitle id="top-pick-heading" className="text-3xl font-bold tracking-tight">{venue.name}</CardTitle>
            </CardHeader>
            <CardContent className="p-0 mt-4">
              <CardDescription className="text-base text-foreground/80">{reason}</CardDescription>
              <div className="flex items-center space-x-4 mt-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-yellow-400" /> {venue.rating}
                </div>
                <span>{venue.musicType}</span>
                <span className="font-semibold text-accent">{venue.activityLevel}</span>
              </div>
            </CardContent>
          </div>
        </div>
      </Card>
    </section>
  );
}
