'use client';

import GoogleMapsProvider from '@/components/map/GoogleMapsProvider';
import MapDetailInner from './MapDetailInner';

interface TripDetailMapProps {
  lat: number;
  lng: number;
  title: string;
}

export default function TripDetailMap({ lat, lng, title }: TripDetailMapProps) {
  return (
    <GoogleMapsProvider>
      <MapDetailInner lat={lat} lng={lng} title={title} />
    </GoogleMapsProvider>
  );
}
