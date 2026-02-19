import axios from 'axios';
import type { WeatherstackResponse, WeatherData } from '../types/weather';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'http://api.weatherstack.com'; // Note: http is usually required for free tier

export const fetchWeatherByCity = async (city: string): Promise<WeatherData> => {
    const response = await axios.get<WeatherstackResponse>(`${BASE_URL}/current`, {
        params: {
            access_key: API_KEY,
            query: city,
        },
    });

    if ((response.data as any).error) {
        throw new Error((response.data as any).error.info || 'Failed to fetch weather');
    }

    const { location, current } = response.data;

    return {
        name: location.name,
        temp: current.temperature,
        feels_like: current.feelslike,
        humidity: current.humidity,
        wind_speed: current.wind_speed,
        pressure: current.pressure,
        description: current.weather_descriptions[0],
        icon: current.weather_icons[0],
        localtime: location.localtime,
    };
};

export const fetchWeatherByCoords = async (lat: number, lon: number): Promise<WeatherData> => {
    const query = `${lat},${lon}`;
    const response = await axios.get<WeatherstackResponse>(`${BASE_URL}/current`, {
        params: {
            access_key: API_KEY,
            query,
        },
    });

    if ((response.data as any).error) {
        throw new Error((response.data as any).error.info || 'Failed to fetch weather');
    }

    const { location, current } = response.data;

    return {
        name: location.name,
        temp: current.temperature,
        feels_like: current.feelslike,
        humidity: current.humidity,
        wind_speed: current.wind_speed,
        pressure: current.pressure,
        description: current.weather_descriptions[0],
        icon: current.weather_icons[0],
        localtime: location.localtime,
    };
};
