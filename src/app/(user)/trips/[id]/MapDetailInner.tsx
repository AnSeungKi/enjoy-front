'use client';

import { GoogleMap, MarkerF } from '@react-google-maps/api';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

interface MapDetailInnerProps {
  lat: number;
  lng: number;
  title: string;
}

export default function MapDetailInner({ lat, lng, title }: MapDetailInnerProps) {
  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={{ lat, lng }}
      zoom={10}
      options={{
        disableDefaultUI: true,
        zoomControl: true,
        dragging: false,
      }}
    >
      <MarkerF position={{ lat, lng }} title={title} />
    </GoogleMap>
  );
}
