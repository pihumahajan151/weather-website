import "./MoodCard.css";

function MoodCard({ weather }) {
  if (!weather) return null;

  const condition = weather.weather[0].main;

  let mood = "😊 Pleasant day";
  let emoji = "🌤";

  if (condition === "Clear") {
    mood = "Energetic & Fresh";
    emoji = "☀️";
  } else if (condition === "Clouds") {
    mood = "Calm & Relaxed";
    emoji = "☁️";
  } else if (condition === "Rain") {
    mood = "Cozy & Peaceful";
    emoji = "🌧";
  } else if (condition === "Snow") {
    mood = "Warm & Lazy";
    emoji = "❄️";
  }

  return (
    <div className="mood-card">
      <h3>Mood Today {emoji}</h3>
      <p>{mood}</p>
    </div>
  );
}

export default MoodCard;
