import React, { useState, useEffect } from "react";
import { GoogleMap, LoadScript, Marker, InfoWindow } from "@react-google-maps/api";
import { fromLatLng, setKey, setLanguage } from "react-geocode"; // ✅ named imports
const mapApiKey = process.env.REACT_APP_MAP_API;

// Then use it wherever you need the Google Maps API key
<LoadScript googleMapsApiKey={mapApiKey} />


// Set API key and language
setKey(process.env.REACT_APP_MAP_API);
setLanguage("en");

const MapFoodComp = ({ center, zoom = 15, height = "400px" }) => {
  const [mapPosition, setMapPosition] = useState({ lat: center.lat, lng: center.lng });
  const [markerPosition, setMarkerPosition] = useState({ lat: center.lat, lng: center.lng });
  const [address, setAddress] = useState("");
  const [infoOpen, setInfoOpen] = useState(false);

  const fetchAddress = async (lat, lng) => {
    try {
      const response = await fromLatLng(lat, lng); // ✅ use fromLatLng
      if (response.results && response.results.length > 0) {
        setAddress(response.results[0].formatted_address);
      }
    } catch (error) {
      console.error("Geocoding error:", error);
    }
  };

  useEffect(() => {
    if (center.lat && center.lng) {
      setMapPosition({ lat: center.lat, lng: center.lng });
      setMarkerPosition({ lat: center.lat, lng: center.lng });
      fetchAddress(center.lat, center.lng);
    }
  }, [center]);

  return (
    <LoadScript googleMapsApiKey={process.env.REACT_APP_MAP_API}>
      <GoogleMap
        mapContainerStyle={{ height: height, width: "100%" }}
        center={mapPosition}
        zoom={zoom}
        onClick={() => setInfoOpen(false)}
      >
        <Marker
          position={markerPosition}
          onClick={() => setInfoOpen(true)}
        />
        {infoOpen && (
          <InfoWindow
            position={markerPosition}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div>{address}</div>
          </InfoWindow>
        )}
      </GoogleMap>
    </LoadScript>
  );
};

export default MapFoodComp;
