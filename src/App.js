import React, { useState } from "react";
import { fetchWeather } from "./api/fetchWeather";

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [cityName, setCityName] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const [recentSearches, setRecentSearches] = useState([]);
  const [unit, setUnit] = useState("celsius");

  const fetchData = async (e) => {
    if (e.key === "Enter") {
      setLoading(true);
      setError(null);
      setWeatherData(null);
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        const data = await fetchWeather(cityName);
        setWeatherData(data);
        setCityName("");

        localStorage.setItem("city", weatherData?.location.name)
        setRecentSearches([
          ...recentSearches,
          weatherData?.location.name,
        ])
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleUnitToggle = () => {
    setUnit(unit === "celsius" ? "fahrenheit" : "celsius");
    const temperature = weatherData?.current.temp_c;
    const newTemperature = unit === "celsius" ? temperature : temperature * 9 / 5 + 32;
    const newWeatherData = {
      ...weatherData,
      current: {
        ...weatherData.current,
        temp_c: newTemperature,
      },
    };
    setWeatherData(newWeatherData);

  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter city name..."
        value={cityName}
        onChange={(e) => setCityName(e.target.value)}
        onKeyDown={fetchData}
      />

      <div className="recent">
        <h2>Recent Searches</h2>
        <ul>
          {recentSearches.map((city, index) => (
            <li key={index}>{city}</li>
          ))}
        </ul>
      </div>

      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      )}

      {error && <div className="error-message"> {error}</div>}

      <button onClick={handleUnitToggle}>Unit toggle</button>



      {weatherData?.location && !loading && (
        <div className="weather-card">
          <h2>
            {weatherData.location.name}, {weatherData.location.region},{" "}
            {weatherData.location.country}
          </h2>
          <div className="weather-details">
            <p className="temperature">
              Temperature: {weatherData.current.temp_c} °C / {weatherData.current.temp_f} °F
            </p>
            <p>Condition: {weatherData.current.condition.text}</p>
            <img
              src={weatherData.current.condition.icon}
              alt={weatherData.current.condition.text}
            />
            <p>Humidity: {weatherData.current.humidity}%</p>
            <p>Pressure: {weatherData.current.pressure_mb} mb</p>
            <p>Visibility: {weatherData.current.vis_km} km</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
