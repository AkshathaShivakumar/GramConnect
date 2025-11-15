import React from 'react';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '400px'
};

const defaultCenter = {
  lat: 12.9716,
  lng: 77.5946
};

const HospitalMap = ({ hospitals }) => {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY
  });

  if (!isLoaded) return <p>Loading Map...</p>;

  return (
    <GoogleMap mapContainerStyle={containerStyle} center={defaultCenter} zoom={12}>
      {hospitals.map((hospital) => (
        <Marker
          key={hospital._id}
          position={{ lat: hospital.latitude, lng: hospital.longitude }}
          title={hospital.name}
        />
      ))}
    </GoogleMap>
  );
};

export default HospitalMap;