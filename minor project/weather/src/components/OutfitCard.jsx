import "./OutfitCard.css";

function OutfitCard({ weather }) {
  if (!weather) return null;

  const temp = weather.main.temp;

  let outfit = "Comfort wear 👕";

  if (temp > 30) {
    outfit = "T-shirt & Sunglasses 😎";
  } else if (temp > 20) {
    outfit = "Light jacket or shirt 🧥";
  } else if (temp > 10) {
    outfit = "Warm sweater 🧶";
  } else {
    outfit = "Heavy jacket & boots 🥾";
  }

  return (
    <div className="outfit-card">
      <h3>Outfit Suggestion 👗</h3>
      <p>{outfit}</p>
    </div>
  );
}

export default OutfitCard;
