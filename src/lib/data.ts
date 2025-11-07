import type { Venue } from './types';

export const venues: Venue[] = [
  {
    id: '1',
    name: 'Velvet Underground',
    position: { lat: 40.7484, lng: -73.9857 },
    musicType: 'House & Techno',
    entryFees: '$20',
    crowdVibes: 'Energetic, underground scene',
    operatingHours: '10 PM - 4 AM',
    rating: 4.8,
    activityLevel: 'Packed',
    distance: '0.8 mi',
    image: {
      id: "velvet_underground",
      url: "https://images.unsplash.com/photo-1582732293324-c01003531b7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxtdXNpYyUyMGNsdWJ8ZW58MHx8fHwxNzYyODg3NDEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      hint: "music club"
    },
    imGoingCount: 89,
    reviews: [
      { id: 1, author: 'Alex', avatar: 'https://i.pravatar.cc/40?u=alex', rating: 5, comment: 'The best techno in the city. The sound system is insane!' },
    ],
    location: '123 Downtown Ave',
    vibes: ['Energetic', 'Underground', 'Late Night'],
    guestDJ: 'ARTBAT'
  },
  {
    id: '2',
    name: 'The Rouge Lounge',
    position: { lat: 40.73061, lng: -73.935242 },
    musicType: 'R&B & Hip Hop',
    entryFees: '$15',
    crowdVibes: 'Chill, sophisticated, and relaxed',
    operatingHours: '7 PM - 2 AM',
    rating: 4.6,
    activityLevel: 'High',
    distance: '1.2 mi',
    image: {
      id: "the_rouge_lounge",
      url: "https://images.unsplash.com/photo-1516998084993-9c594a10f8be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxuZW9uJTIwZGFuY2V8ZW58MHx8fHwxNzYyODg3NjM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      hint: "neon dance"
    },
    imGoingCount: 152,
    reviews: [
      { id: 1, author: 'David', avatar: 'https://i.pravatar.cc/40?u=david', rating: 5, comment: 'Perfect for a date night. The cocktails are top-notch.' },
    ],
    location: '456 Uptown St',
    vibes: ['Sophisticated', 'Chill', 'Intimate'],
  },
  {
    id: '3',
    name: 'Neon Nights',
    position: { lat: 40.7128, lng: -74.0060 },
    musicType: 'EDM & Dance',
    entryFees: '$25',
    crowdVibes: 'Trendy, scenic, and social',
    operatingHours: '8 PM - 3 AM',
    rating: 4.7,
    activityLevel: 'High',
    distance: '0.5 mi',
    image: {
      id: "neon_nights",
      url: "https://images.unsplash.com/photo-1563212139-2a1381596702?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8ZWRtJTIwZGFuY2V8ZW58MHx8fHwxNzYyODg3NjM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      hint: "edm dance"
    },
    imGoingCount: 212,
    reviews: [
      { id: 1, author: 'Ben', avatar: 'https://i.pravatar.cc/40?u=ben', rating: 4, comment: 'The view is breathtaking! Music is mainstream but fun.' },
    ],
    location: '789 Rooftop Blvd',
    vibes: ['Trendy', 'Scenic', 'Social'],
    guestDJ: 'Tiesto'
  },
];
