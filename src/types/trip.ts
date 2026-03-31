export interface Coordinate {
  lat: number;
  lng: number;
}

export interface TripDay {
  id: string;
  dayNumber: number;
  date: string;
  title: string;
  places: TripPlace[];
}

export interface TripPlace {
  id: string;
  name: string;
  description: string;
  coordinate: Coordinate;
  category: PlaceCategory;
  startTime?: string;
  endTime?: string;
  cost?: number;
  currency?: string;
  photos?: string[];
}

export type PlaceCategory =
  | 'accommodation'
  | 'restaurant'
  | 'attraction'
  | 'transport'
  | 'shopping'
  | 'activity'
  | 'other';

export interface Trip {
  id: string;
  title: string;
  description: string;
  coverImage?: string;
  country: string;
  city: string;
  coordinate: Coordinate;
  startDate: string;
  endDate: string;
  days: TripDay[];
  tags: string[];
  isPublic: boolean;
  likes: number;
  views: number;
  author: TripAuthor;
  createdAt: string;
  updatedAt: string;
}

export interface TripAuthor {
  id: string;
  name: string;
  avatar?: string;
}

export interface TripSummary {
  id: string;
  title: string;
  description: string;
  coverImage?: string;
  country: string;
  city: string;
  coordinate: Coordinate;
  startDate: string;
  endDate: string;
  tags: string[];
  likes: number;
  views: number;
  author: TripAuthor;
  dayCount: number;
}
