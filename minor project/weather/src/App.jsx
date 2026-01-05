import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import MoodCard from "./components/MoodCard";
import OutfitCard from "./components/OutfitCard";
import { getCurrentWeather, getWeatherForecast } from "./services/weatherAPI";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    if (!city) return;

    setLoading(true);
    setError("");

    try {
      const weatherData = await getCurrentWeather(city);
      const forecastData = await getWeatherForecast(city);

      setWeather(weatherData);
      setForecast(forecastData.list);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>🌦 Weather App</h1>

      <SearchBar onSearch={handleSearch} loading={loading} />

      {!weather && !loading && <p>Search a city to see weather</p>}

      {loading && <p>Loading...</p>}

      {error && <p className="error">{error}</p>}

      {weather && (
        <>
          <WeatherCard data={weather} />
          <MoodCard weather={weather} />
          <OutfitCard weather={weather} />
          <Forecast forecast={forecast} />
        </>
      )}
    </div>
  );
}

export default App;
