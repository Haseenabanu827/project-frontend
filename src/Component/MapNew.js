import React from 'react';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '230px', // same as your old height
};

const center = {
  lat: 20.9121088,
  lng: 70.3819001,
};

function MapNew({ mapValueFunc }) {
  // Load the Google Maps API
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: 'YOUR_API_KEY_HERE', // replace with your Google Maps API key
  });

  if (!isLoaded) return <div>Loading Map...</div>;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={15}
      onClick={mapValueFunc} // your map click callback
    >
      <Marker position={center} />
    </GoogleMap>
  );
}

export default React.memo(MapNew);
