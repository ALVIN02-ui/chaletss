import React from 'react';

export default function PropertyMap({ lat, lng }) {
  const src = `https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
  return (
    <div style={{ width: '100%', height: 300 }}>
      <iframe
        title="property-map"
        src={src}
        style={{ border: 0, width: '100%', height: '100%' }}
        loading="lazy"
      />
    </div>
  );
}
