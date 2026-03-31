'use client';

import type { TripSummary } from '@/types/trip';
import GoogleMapsProvider from './GoogleMapsProvider';
import WorldMap from './WorldMap';

interface MapWrapperProps {
  trips: TripSummary[];
  className?: string;
}

export default function MapWrapper({ trips, className }: MapWrapperProps) {
  return (
    <GoogleMapsProvider>
      <WorldMap trips={trips} className={className} />
    </GoogleMapsProvider>
  );
}
