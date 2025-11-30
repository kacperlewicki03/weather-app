import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { type RootState } from "../store";
import CityCard from "../components/CityCard";
import SearchCityForm from "../components/SearchCityForm";
import { cities as citiesData } from "../data/cities";
import { getWeather, type WeatherData } from "../api/weather";
import UnitSwitcher from "../components/UnitSwitcher";
import "../styles/home.css";

interface CityWithWeather {
  id: number;
  name: string;
  weather?: WeatherData;
}

const Home = () => {
  const [query, setQuery] = useState("");
  const [cities, setCities] = useState<CityWithWeather[]>(citiesData);
  const unit = useSelector((state: RootState) => state.unit.unit);

  useEffect(() => {
    const fetchWeather = async () => {
      const results = await Promise.all(
        citiesData.map((city) => getWeather(city.name))
      );

      const citiesWithWeather = citiesData.map((city, idx) => ({
        ...city,
        weather: results[idx],
      }));

      setCities(citiesWithWeather);
    };

    fetchWeather();
  }, []);

  const filteredCities = cities.filter((city) =>
    city.name.toLowerCase().includes(query.toLowerCase())
  );

  const convertTemp = (temp: number) => {
    if (unit === "F") return Math.round(temp * 1.8 + 32);
    if (unit === "K") return Math.round(temp + 273.15);
    return temp;
  };

  return (
    <>
      <div className="header">
        <h1>Weather</h1>
        <div className="switcher">
          <UnitSwitcher />
        </div>
        <div className="form">
          <SearchCityForm query={query} onChange={setQuery} />
        </div>
      </div>

      <div className="city-cards">
        {filteredCities.map((city) => (
          <CityCard
            key={city.id}
            name={city.name}
            temp={city.weather ? convertTemp(city.weather.temp) : 0}
            time={city.weather?.time ?? "-:-"}
            condition={city.weather?.condition ?? "-"}
            high={city.weather ? convertTemp(city.weather.high) : 0}
            low={city.weather ? convertTemp(city.weather.low) : 0}
          />
        ))}
      </div>
    </>
  );
};

export default Home;
