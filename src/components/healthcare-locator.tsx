import React, { useState } from "react";

const GOOGLE_MAPS_API_KEY = "AIzaSyDCgeSAKYsqmtOdKm61_1qpUhz11_lSyGY";

export default function HealthcareLocator() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setError(null);
        },
        (err) => {
          setError("Unable to retrieve your location.");
        }
      );
    } else {
      setError("Geolocation is not supported by your browser.");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 border rounded shadow bg-white">
      <h2 className="text-lg font-bold mb-2">Find Nearby Humanitarian Health Services</h2>
      <button
        className="bg-green-500 text-white px-4 py-1 rounded mb-2"
        onClick={getLocation}
      >
        Use My Location
      </button>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      {location && (
        <iframe
          title="Google Map"
          width="100%"
          height="300"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src={`https://www.google.com/maps/embed/v1/search?key=${GOOGLE_MAPS_API_KEY}&q=clinic+hospital+health+center&center=${location.lat},${location.lng}&zoom=13`}
        />
      )}
      {!location && !error && (
        <p className="text-sm text-muted-foreground">Click the button to find services near you.</p>
      )}
    </div>
  );
}
