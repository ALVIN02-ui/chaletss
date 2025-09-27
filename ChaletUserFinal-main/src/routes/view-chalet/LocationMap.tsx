import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GOOGLE_API_KEY } from '@/config';

interface Location {
  coordinates: {
    lat: number;
    lng: number;
  };
  locationName: string;
  address: string;
}

interface LocationMapProps {
  location: Location;
}

const LocationMap = ({ location }: LocationMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const { coordinates, locationName, address } = location;

  useEffect(() => {
    const initializeMap = () => {
      if (!mapRef.current || !window.google) return;

      const map = new window.google.maps.Map(mapRef.current, {
        center: { lat: coordinates.lat, lng: coordinates.lng },
        zoom: 15,
        mapTypeId: window.google.maps.MapTypeId.ROADMAP,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'on' }]
          }
        ]
      });

      const marker = new window.google.maps.Marker({
        position: { lat: coordinates.lat, lng: coordinates.lng },
        map: map,
        title: locationName,
        animation: window.google.maps.Animation.DROP,
      });

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="padding: 10px; max-width: 200px;">
            <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: bold;">${locationName}</h3>
            <p style="margin: 0; font-size: 14px; color: #666;">${address}</p>
            <div style="margin-top: 8px;">
              <a href="https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}" 
                 target="_blank" 
                 style="color: #1976d2; text-decoration: none; font-size: 14px;">
                Get Directions
              </a>
            </div>
          </div>
        `,
      });

      marker.addListener('click', () => {
        infoWindow.open(map, marker);
      });
    };

    if (window.google) {
      initializeMap();
    } else {
      // Wait for Google Maps to load
      const checkGoogleMaps = setInterval(() => {
        if (window.google) {
          clearInterval(checkGoogleMaps);
          initializeMap();
        }
      }, 100);
      
      return () => clearInterval(checkGoogleMaps);
    }
  }, [coordinates, locationName, address]);

  // Load Google Maps script
  useEffect(() => {
    if (!window.google && GOOGLE_API_KEY) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_API_KEY}&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        console.log('Google Maps loaded successfully');
      };
      script.onerror = () => {
        console.error('Failed to load Google Maps');
      };
      document.head.appendChild(script);

      return () => {
        if (document.head.contains(script)) {
          document.head.removeChild(script);
        }
      };
    }
  }, []);

  return (
    <Card className="mt-4">
      <CardHeader>
        <CardTitle className="text-lg">Where you'll be</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 mb-4">{address}</p>
        {!GOOGLE_API_KEY && (
          <div className="w-full h-96 rounded-lg border border-gray-200 flex items-center justify-center bg-gray-50">
            <p className="text-gray-500">Google Maps API key not configured</p>
          </div>
        )}
        <div
          ref={mapRef}
          className={`w-full h-96 rounded-lg border border-gray-200 ${!GOOGLE_API_KEY ? 'hidden' : ''}`}
          style={{ zIndex: 0 }} // Ensure proper stacking context
        />
      </CardContent>
    </Card>
  );
};

export default LocationMap;
