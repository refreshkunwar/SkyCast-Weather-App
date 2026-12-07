import { createContext, useContext, useEffect, useState } from "react";

const WeatherContext = createContext();

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export function WeatherProvider({ children }) {
  const [city, setCity] = useState("Kathmandu");
  const [unit, setUnit] = useState(
    () => localStorage.getItem("weatherUnit") || "metric"
  );
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("weatherUnit", unit);
  }, [unit]);

  useEffect(() => {
    async function fetchWeather() {
      if (!API_KEY) {
        setError("API key is missing. Check your .env file.");
        return;
      }

      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${unit}`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch weather data.");
        }

        const data = await response.json();
        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city, unit]);

  return (
    <WeatherContext.Provider
      value={{
        city,
        setCity,
        unit,
        setUnit,
        weather,
        loading,
        error,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  return useContext(WeatherContext);
}