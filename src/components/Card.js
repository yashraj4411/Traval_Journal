import React, { useEffect, useState } from "react";
import gps from "./gps.png";

export default function Card(props) {
    const [weather, setWeather] = useState(null);

    useEffect(() => {
        const apiKey = "7791861b01d92ce7489af7f94dd69dbb";  // ← Replace with your key
        const city = props.item.city;   // e.g., "Varanasi"

        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
            .then(res => res.json())
            .then(data => {
                if (data.main) {
                    setWeather(data.main.temp + "°C");
                } else {
                    setWeather("N/A");
                }
            })
            .catch(err => console.error("Weather fetch error:", err));
    }, [props.item.city]);

    return (
        <div className="card">
            <div className="card-image-section">
                <img className="card-img" src={props.item.imageUrl} alt="card-img" />
                <h1 className="card-title">{props.item.title}</h1>
            </div>

            <div className="card-content">
                <div className="card-head">
                    <img className="map-icon" src={gps} alt="map-icon" />
                    <span className="location">{props.item.location}</span>
                    <a href={props.item.googleMapsUrl} className="g-map-link" target="_blank" rel="noreferrer">
                        View on Google Maps
                    </a>
                </div>

                {/* 🧊 Weather info section */}
                <div className="card-weather">
                    <strong>Current Weather:</strong> {weather ? weather : "Loading..."}
                </div>

                <div className="card-body">
                    <p className="card-description">{props.item.description}</p>
                </div>
            </div>
        </div>
    );
}
