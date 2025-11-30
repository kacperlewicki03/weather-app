import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { type RootState } from "../store";
import { getWeatherDetails } from "../api/weather";
import { useEffect, useState } from "react";
import { type WeatherDetails } from "../types/WeatherDetails";
import UnitSwitcher from "../components/UnitSwitcher";
import "../styles/details.css";

export default function Details() {
  const { city } = useParams();
  const navigate = useNavigate();
  const unit = useSelector((state: RootState) => state.unit.unit);
  const [details, setDetails] = useState<WeatherDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!city) return;
    getWeatherDetails(city)
      .then((data) => {
        setDetails(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [city]);

  if (loading) return <p>Loading...</p>;
  if (!details) return <p>Couldn't load weather data</p>;

  return (
    <>
      <div className="header">
        <h1>{city}</h1>
        <div className="switcher">
          <UnitSwitcher />
        </div>
      </div>
      <button className="button-35" onClick={() => navigate("/")}>
        ←
      </button>
      <div className="details-container">
        <div className="details-card">
          <div className="current-weather">
            <img
              src={`https://openweathermap.org/img/wn/${details.current.icon}@2x.png`}
              alt={details.current.description}
            />
            <div className="current-info">
              <h2>{convertTemp(details.current.temp, unit)}</h2>
              <p>{details.current.description}</p>
              <p>Overcast: {details.current.clouds}%</p>
              <p>
                Wind: {details.current.wind.speed} m/s, direction:{" "}
                {degToCompass(details.current.wind.direction)}
              </p>
              <p>
                Rainfall: {details.current.precipitation.probability}% (type:{" "}
                {details.current.precipitation.type},{" "}
                {details.current.precipitation.amount} mm/m²)
              </p>
            </div>
          </div>

          <h3>Forecast for 5 days</h3>
          <div className="forecast-row">
            {details.forecast.map((day) => (
              <div key={day.date} className="forecast-item">
                <p>{day.date}</p>
                <img
                  src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                  alt={day.description}
                />
                <p>{convertTemp(day.temp, unit)}</p>
                <p>{day.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function convertTemp(temp: number, unit: string): string {
  switch (unit) {
    case "C":
      return `${temp.toFixed(1)} °C`;
    case "F":
      return `${(temp * 1.8 + 32).toFixed(1)} °F`;
    case "K":
      return `${(temp + 273.15).toFixed(1)} K`;
    default:
      return `${temp.toFixed(1)}°`;
  }
}

function degToCompass(num: number) {
  const val = Math.floor(num / 22.5 + 0.5);
  const arr = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return arr[val % 8];
}
