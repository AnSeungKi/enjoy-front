'use client';

import { useState, useCallback } from 'react';
import { GoogleMap, MarkerF } from '@react-google-maps/api';
import { MAP_DEFAULT_CENTER } from '@/lib/constants';

interface PlaceMapPickerProps {
  lat?: number;
  lng?: number;
  onSelect: (lat: number, lng: number) => void;
  className?: string;
}

const mapContainerStyle = { width: '100%', height: '100%' };

export default function PlaceMapPicker({ lat, lng, onSelect, className = '' }: PlaceMapPickerProps) {
  const [marker, setMarker] = useState<{ lat: number; lng: number } | null>(
    lat && lng ? { lat, lng } : null
  );

  const handleClick = useCallback(
    (e: google.maps.MapMouseEvent) => {
      if (e.latLng) {
        const newPos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
        setMarker(newPos);
        onSelect(newPos.lat, newPos.lng);
      }
    },
    [onSelect]
  );

  return (
    <div className={`overflow-hidden rounded-xl ${className}`}>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={marker || MAP_DEFAULT_CENTER}
        zoom={marker ? 14 : 5}
        onClick={handleClick}
        options={{
          disableDefaultUI: true,
          zoomControl: true,
          clickableIcons: false,
        }}
      >
        {marker && <MarkerF position={marker} animation={google.maps.Animation.DROP} />}
      </GoogleMap>
    </div>
  );
}
