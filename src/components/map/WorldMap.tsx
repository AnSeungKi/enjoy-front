'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { GoogleMap, MarkerF, InfoWindowF } from '@react-google-maps/api';
import type { TripSummary } from '@/types/trip';
import { MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM } from '@/lib/constants';
import { useTripStore } from '@/stores/useTripStore';
import TripPopupCard from '@/components/trip/TripPopupCard';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

const mapOptions: google.maps.MapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
  styles: [
    {
      featureType: 'water',
      elementType: 'geometry',
      stylers: [{ color: '#a3ccf2' }],
    },
    {
      featureType: 'landscape',
      elementType: 'geometry',
      stylers: [{ color: '#f0f0f0' }],
    },
  ],
};

interface WorldMapProps {
  trips: TripSummary[];
  className?: string;
}

export default function WorldMap({ trips, className = '' }: WorldMapProps) {
  const mapRef = useRef<google.maps.Map | null>(null);
  const [activeInfoWindow, setActiveInfoWindow] = useState<string | null>(null);
  const hoveredTripId = useTripStore((s) => s.hoveredTripId);
  const selectedTripId = useTripStore((s) => s.selectedTripId);
  const setSelectedTripId = useTripStore((s) => s.setSelectedTripId);

  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
  }, []);

  // 선택된 여행으로 이동
  useEffect(() => {
    if (!selectedTripId || !mapRef.current) return;
    const trip = trips.find((t) => t.id === selectedTripId);
    if (trip) {
      mapRef.current.panTo({ lat: trip.coordinate.lat, lng: trip.coordinate.lng });
      mapRef.current.setZoom(6);
      setActiveInfoWindow(trip.id);
    }
  }, [selectedTripId, trips]);

  const handleMarkerClick = (tripId: string) => {
    setSelectedTripId(tripId);
    setActiveInfoWindow(tripId);
  };

  return (
    <div className={`h-full w-full ${className}`}>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={MAP_DEFAULT_CENTER}
        zoom={MAP_DEFAULT_ZOOM}
        options={mapOptions}
        onLoad={onLoad}
        onClick={() => setActiveInfoWindow(null)}
      >
        {trips.map((trip) => (
          <MarkerF
            key={trip.id}
            position={{ lat: trip.coordinate.lat, lng: trip.coordinate.lng }}
            onClick={() => handleMarkerClick(trip.id)}
            animation={hoveredTripId === trip.id ? google.maps.Animation.BOUNCE : undefined}
            icon={
              hoveredTripId === trip.id
                ? {
                    url: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png',
                    scaledSize: new google.maps.Size(40, 40),
                  }
                : undefined
            }
          >
            {activeInfoWindow === trip.id && (
              <InfoWindowF
                position={{ lat: trip.coordinate.lat, lng: trip.coordinate.lng }}
                onCloseClick={() => setActiveInfoWindow(null)}
              >
                <TripPopupCard trip={trip} />
              </InfoWindowF>
            )}
          </MarkerF>
        ))}
      </GoogleMap>
    </div>
  );
}
