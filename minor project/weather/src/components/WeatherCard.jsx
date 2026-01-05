import "./WeatherCard.css";

function WeatherCard({ data }) {
  return (
    <div className="weather-card">
      <h2>
        {data.name}, {data.sys.country}
      </h2>

      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="weather icon"
      />

      <p>{data.main.temp}°C</p>
      <p>{data.weather[0].main}</p>
      <p>{data.weather[0].description}</p>
      <p>Humidity: {data.main.humidity}%</p>
      <p>Wind: {data.wind.speed} m/s</p>
    </div>
  );
}

export default WeatherCard;
