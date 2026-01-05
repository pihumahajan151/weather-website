import "./Forecast.css";

function Forecast({ forecast }) {
  if (!forecast || forecast.length === 0) return null;

  // Pick one forecast per day (every 8th item = 24 hours)
  const dailyForecast = forecast.filter((item, index) => index % 8 === 0);

  return (
    <div className="forecast">
      <h3>5-Day Forecast</h3>

      <div className="forecast-grid">
        {dailyForecast.slice(0, 5).map((item, index) => (
          <div key={index} className="forecast-card">
            <p>{item.dt_txt.split(" ")[0]}</p>
            <p>{item.main.temp}°C</p>
            <p>{item.weather[0].main}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Forecast;
