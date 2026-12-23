/**
 * @module views/explore/ExploreGoogleMap.tsx
 * Explore, global pulse map, and events view component (ExploreGoogleMap).
 */
import { GoogleMap, MarkerF, useJsApiLoader } from '@react-google-maps/api';
import { ENV } from '../../config/env';
import { MEDIA } from '../../models/MediaModel';

interface ExploreGoogleMapProps {
  zoomLevel: number;
  markers?: Array<{ id: string; title: string; lat: number; lng: number; onClick?: () => void }>;
}

const DEFAULT_CENTER = { lat: 1.4382, lng: 103.789 };

function GoogleMapCanvas({ apiKey, zoomLevel, markers }: ExploreGoogleMapProps & { apiKey: string }) {
  const { isLoaded } = useJsApiLoader({
    id: 'infliq-google-map',
    googleMapsApiKey: apiKey,
    preventGoogleFontsLoading: true,
  });

  if (!isLoaded) {
    return (
      <img
        src={MEDIA.explore.map}
        alt="Explore city pulse map"
        className="h-full w-full object-cover transition-transform duration-300 dark:brightness-75 dark:contrast-110"
        style={{ transform: `scale(${zoomLevel})` }}
      />
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={{ width: '100%', height: '100%' }}
      center={DEFAULT_CENTER}
      zoom={Math.round(13 + (zoomLevel - 1) * 5)}
      options={{ disableDefaultUI: true, clickableIcons: false }}
    >
      {markers?.map((m) => (
        <MarkerF
          key={m.id}
          position={{ lat: m.lat, lng: m.lng }}
          title={m.title}
          onClick={m.onClick}
        />
      ))}
    </GoogleMap>
  );
}

export function ExploreGoogleMap({ zoomLevel, markers = [] }: ExploreGoogleMapProps) {
  const apiKey = ENV.googleMapsApiKey;

  if (apiKey) {
    return <GoogleMapCanvas apiKey={apiKey} zoomLevel={zoomLevel} markers={markers} />;
  }

  return (
    <img
      src={MEDIA.explore.map}
      alt="Explore city pulse map"
      className="h-full w-full object-cover transition-transform duration-300 dark:brightness-75 dark:contrast-110"
      style={{ transform: `scale(${zoomLevel})` }}
    />
  );
}
