"use client";

import Image from 'next/image';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import AttendanceButton from '@/components/attendance-button';
import type { Venue } from '@/lib/types';
import { Star, Music, DollarSign, Clock, Users } from 'lucide-react';

type VenueDetailsSheetProps = {
  venue: Venue | null;
  open: boolean;
  onClose: () => void;
};

export default function VenueDetailsSheet({ venue, open, onClose }: VenueDetailsSheetProps) {
  if (!venue) return null;

  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent side="bottom" className="h-[90vh] text-foreground bg-background border-t-primary/50">
        <ScrollArea className="h-full w-full rounded-md p-4 md:p-6">
          <div className="max-w-4xl mx-auto">
            <SheetHeader className="relative -mx-4 -mt-4 md:-mx-6 md:-mt-6">
              <div className="relative h-64 md:h-80 w-full">
                <Image
                  src={venue.image.url}
                  alt={`Image of ${venue.name}`}
                  data-ai-hint={venue.image.hint}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
              </div>
              <div className="relative -mt-12 px-4 md:px-6 pb-4">
                <SheetTitle className="text-4xl font-extrabold">{venue.name}</SheetTitle>
                <SheetDescription className="text-lg text-muted-foreground mt-1">{venue.crowdVibes}</SheetDescription>
              </div>
            </SheetHeader>

            <div className="grid md:grid-cols-3 gap-8 mt-6">
              <div className="md:col-span-2 space-y-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-primary">Details</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-start"><Music className="w-4 h-4 mr-3 mt-0.5 text-accent shrink-0" /><span>{venue.musicType}</span></div>
                    <div className="flex items-start"><DollarSign className="w-4 h-4 mr-3 mt-0.5 text-accent shrink-0" /><span>{venue.entryFees}</span></div>
                    <div className="flex items-start"><Clock className="w-4 h-4 mr-3 mt-0.5 text-accent shrink-0" /><span>{venue.operatingHours}</span></div>
                    <div className="flex items-start"><Star className="w-4 h-4 mr-3 mt-0.5 text-accent shrink-0" /><span>{venue.rating} / 5</span></div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4 text-primary">Community Vibe</h3>
                  <div className="space-y-4">
                    {venue.reviews.map(review => (
                      <div key={review.id} className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarImage src={review.avatar} />
                          <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-semibold">{review.author}</p>
                            <div className="flex items-center text-xs text-muted-foreground">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/50'}`} />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{review.comment}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="md:col-span-1 space-y-6">
                 <div className="p-4 rounded-lg bg-card">
                    <h3 className="font-semibold text-lg flex items-center mb-3">
                        <Users className="w-5 h-5 mr-2 text-accent" />
                        Who's Going?
                    </h3>
                    <AttendanceButton initialCount={venue.imGoingCount} />
                </div>
                <div className="p-4 rounded-lg bg-card">
                    <h3 className="font-semibold text-lg mb-3">Activity Level</h3>
                    <Badge variant="outline" className="w-full justify-center py-2 text-base font-bold border-accent text-accent">
                        {venue.activityLevel}
                    </Badge>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
