export interface WeatherstackResponse {
  location: {
    name: string;
    country: string;
    region: string;
    localtime: string;
    timezone_id: string;
  };
  current: {
    temperature: number;
    weather_icons: string[];
    weather_descriptions: string[];
    wind_speed: number;
    humidity: number;
    pressure: number;
    feelslike: number;
    observation_time: string;
  };
}

// Keeping a unified interface for the UI to consume, or mapping it
export interface WeatherData {
  name: string;
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  pressure: number;
  description: string;
  icon: string;
  localtime: string;
}

export interface WeatherState {
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
}
