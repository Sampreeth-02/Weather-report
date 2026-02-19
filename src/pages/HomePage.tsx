import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import Clock from '../components/Clock';
import Loader from '../components/Loader';
import { fetchWeatherByCity, fetchWeatherByCoords } from '../services/weatherService';
import type { WeatherData } from '../types/weather';
import { AlertCircle, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './HomePage.css';

const HomePage: React.FC = () => {
    const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const getWeatherData = async (city: string) => {
        setLoading(true);
        setError(null);
        try {
            const weather = await fetchWeatherByCity(city);
            setCurrentWeather(weather);
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'City not found. Please try again.');
            setCurrentWeather(null);
        } finally {
            setLoading(false);
        }
    };

    const getWeatherDataByCoords = async (lat: number, lon: number) => {
        setLoading(true);
        setError(null);
        try {
            const weather = await fetchWeatherByCoords(lat, lon);
            setCurrentWeather(weather);
        } catch (err: any) {
            console.error(err);
            setError('Could not fetch weather for your location.');
        } finally {
            setLoading(false);
        }
    };

    const handleLocationClick = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    getWeatherDataByCoords(position.coords.latitude, position.coords.longitude);
                },
                () => {
                    setError('Geolocation permission denied.');
                },
                { enableHighAccuracy: false, timeout: 5000, maximumAge: 0 }
            );
        } else {
            setError('Geolocation is not supported by your browser.');
        }
    };

    useEffect(() => {
        // Attempt to get live location on first load
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // If location is successful, get weather for coordinates
                    getWeatherDataByCoords(position.coords.latitude, position.coords.longitude);
                },
                (error) => {
                    // If location fails or is denied, fall back to Bangalore
                    console.warn('Geolocation failed:', error.message);
                    getWeatherData('Bangalore');
                },
                { enableHighAccuracy: false, timeout: 5000, maximumAge: 0 }
            );
        } else {
            // Geolocation not supported, fall back to Bangalore
            getWeatherData('Bangalore');
        }
    }, []);

    // Update background based on weather condition (simplified for Weatherstack)
    useEffect(() => {
        if (currentWeather) {
            const condition = currentWeather.description.toLowerCase();
            if (condition.includes('cloud')) document.body.className = 'weather-clouds';
            else if (condition.includes('rain')) document.body.className = 'weather-rain';
            else if (condition.includes('snow')) document.body.className = 'weather-snow';
            else if (condition.includes('clear') || condition.includes('sunny')) document.body.className = 'weather-clear';
            else document.body.className = '';
        }
    }, [currentWeather]);

    return (
        <div className="home-container">
            <header className="home-header">
                <div className="top-bar">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="brand"
                    >
                        Sky<span className="accent">Sync</span>
                    </motion.div>
                    <Clock />
                </div>
                <SearchBar onSearch={getWeatherData} onLocationClick={handleLocationClick} />
            </header>

            <main className="home-content">
                <AnimatePresence mode="wait">
                    {loading ? (
                        <motion.div
                            key="loader"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <Loader />
                        </motion.div>
                    ) : error ? (
                        <motion.div
                            key="error"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="error-card glass-card"
                        >
                            <AlertCircle size={48} className="error-icon" />
                            <p>{error}</p>
                            <button
                                className="retry-btn"
                                onClick={() => getWeatherData('Bangalore')}
                            >
                                <RefreshCcw size={18} />
                                Try Default City
                            </button>
                        </motion.div>
                    ) : currentWeather ? (
                        <motion.div
                            key="data"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="weather-display"
                        >
                            <WeatherCard data={currentWeather} />
                        </motion.div>
                    ) : null}
                </AnimatePresence>
            </main>

            <footer className="home-footer">
                <p>© 2026 SkySync Weather. Data by Weatherstack.</p>
            </footer>
        </div>
    );
};

export default HomePage;
