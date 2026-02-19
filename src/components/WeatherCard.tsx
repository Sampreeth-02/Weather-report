import React from 'react';
import { Thermometer, Wind, Droplets, MapPin } from 'lucide-react';
import type { WeatherData } from '../types/weather';
import { motion } from 'framer-motion';
import './WeatherCard.css';

interface WeatherCardProps {
    data: WeatherData;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ data }) => {
    const { name, temp, feels_like, humidity, wind_speed, pressure, description, icon, localtime } = data;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="weather-card glass-card"
        >
            <div className="card-header">
                <div className="location-info">
                    <h1>{name}</h1>
                    <p className="date-info">
                        <MapPin size={16} />
                        Local time: {localtime}
                    </p>
                </div>
                <div className="weather-main">
                    <img src={icon} alt={description} className="weather-icon" />
                    <div className="temp-info">
                        <span className="current-temp">{Math.round(temp)}°C</span>
                        <span className="condition">{description}</span>
                    </div>
                </div>
            </div>

            <div className="details-grid">
                <div className="detail-item">
                    <Thermometer className="detail-icon" />
                    <div className="detail-text">
                        <span className="label">Feels Like</span>
                        <span className="value">{Math.round(feels_like)}°C</span>
                    </div>
                </div>
                <div className="detail-item">
                    <Droplets className="detail-icon" />
                    <div className="detail-text">
                        <span className="label">Humidity</span>
                        <span className="value">{humidity}%</span>
                    </div>
                </div>
                <div className="detail-item">
                    <Wind className="detail-icon" />
                    <div className="detail-text">
                        <span className="label">Wind Speed</span>
                        <span className="value">{wind_speed} km/h</span>
                    </div>
                </div>
                <div className="detail-item">
                    <div className="detail-icon">
                        <div className="pressure-icon">P</div>
                    </div>
                    <div className="detail-text">
                        <span className="label">Pressure</span>
                        <span className="value">{pressure} hPa</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default WeatherCard;
