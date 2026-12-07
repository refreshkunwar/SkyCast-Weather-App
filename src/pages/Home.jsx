import { useWeather } from "../context/WeatherContext";

function Home() {
  const { city, setCity, unit, setUnit, weather, loading, error } = useWeather();

  const cities = ["Kathmandu", "London", "New York", "Tokyo", "Dubai"];

  return (
    <main className="home">
      <section className="weather-container">
        <div className="dashboard-header">
          <div>
            <p className="eyebrow">LIVE WEATHER DASHBOARD</p>
            <h1>Weather Forecast</h1>
            <p>Discover the weather around the world.</p>
          </div>

          <button
            className="unit-toggle"
            onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}
          >
            {unit === "metric" ? "°C" : "°F"}
          </button>
        </div>

        <div className="controls">
          <label htmlFor="city-select">Choose a city</label>

          <select
            id="city-select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            {cities.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {loading && <p className="message">Loading weather...</p>}

        {error && <p className="error">{error}</p>}

        {weather && !loading && (
          <div className="weather-card">
            <div className="weather-main">
              <div>
                <p className="location">{weather.name}, {weather.sys.country}</p>
                <h2>
                  {Math.round(weather.main.temp)}°
                  {unit === "metric" ? "C" : "F"}
                </h2>
                <p className="condition">{weather.weather[0].description}</p>
              </div>

              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt={weather.weather[0].description}
              />
            </div>

            <div className="weather-details">
              <div className="detail-box">
                <span>Humidity</span>
                <strong>{weather.main.humidity}%</strong>
              </div>

              <div className="detail-box">
                <span>Feels Like</span>
                <strong>
                  {Math.round(weather.main.feels_like)}°
                  {unit === "metric" ? "C" : "F"}
                </strong>
              </div>

              <div className="detail-box">
                <span>Wind Speed</span>
                <strong>{weather.wind.speed} {unit === "metric" ? "m/s" : "mph"}</strong>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;