export interface Review {
  id: number;
  author: string;
  avatar: string;
  rating: number;
  comment: string;
}

export interface Venue {
  id: string;
  name: string;
  position: { lat: number; lng: number };
  musicType: string;
  entryFees: string;
  crowdVibes: string;
  operatingHours: string;
  rating: number;
  activityLevel: 'Packed' | 'High' | 'Moderate' | 'Quiet';
  distance: string;
  reviews: Review[];
  image: {
    id: string;
    url: string;
    hint: string;
  };
  imGoingCount: number;
  location: string;
  vibes: string[];
  guestDJ?: string;
}
