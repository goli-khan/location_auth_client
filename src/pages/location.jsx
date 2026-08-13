import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import io from 'socket.io-client';
import 'leaflet/dist/leaflet.css';
import './location.css'

const socket = io('http://localhost:4000'); // Adjust the URL as needed

function Location() {
    const [position, setPosition] = useState([51.505, -0.09]); // Default position

    useEffect(() => {
        // Request location access
        if (navigator.geolocation) {
            navigator.geolocation.watchPosition(
                (position) => {
                    const newLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    };
                    setPosition([newLocation.lat, newLocation.lng]);
                    socket.emit('locationUpdate', newLocation); // Send location to server
                },
                (error) => {
                    console.error("Error getting location: ", error);
                },
                {
                    enableHighAccuracy: true,
                    maximumAge: 0,
                    timeout: 5000,
                }
            );
        } else {
            console.error("Geolocation is not supported by this browser.");
        }

        socket.on('locationUpdate', (location) => {
            setPosition([location.lat, location.lng]);
        });

        return () => {
            socket.off('locationUpdate');
        };
    }, []);

    return (
        <div className="map-container">
            <MapContainer center={position} zoom={13} style={{ height: "100vh", width: "100%" }}>
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <Marker position={position}>
                    <Popup>
                        Current Location
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    );
}

export default Location;
