import { useState, useEffect } from "react";
import axios from "axios";

export default function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  axios.get("http://localhost:3001/weather")
      .then(res => {
        setWeather(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center">Loading...</div>;
  if (!weather) return <div className="text-center">Unable to load weather</div>;

  return (
    <div className="card">
      <div className="card-header bg-primary text-white">
        <h5>Weather in {weather.city}</h5>
      </div>
      <div className="card-body text-center">
        <img src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`} alt={weather.description} style={{ width: "100px" }} />
        <h2>{weather.temperature}°C</h2>
        <p>{weather.description}</p>
        <div className="row">
          <div className="col-6">
            <small>Humidity</small>
            <p><strong>{weather.humidity}%</strong></p>
          </div>
          <div className="col-6">
            <small>Feels Like</small>
            <p><strong>{weather.feelsLike}°C</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}
