import axios from "axios";
import { type WeatherDetails } from "../types/WeatherDetails";

const API_KEY = "f485c71ecb70b9bf293eedbae02e813c";

const axiosClient = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
  params: {
    appid: API_KEY,
    units: "metric",
  },
});

export interface WeatherData {
  temp: number;
  condition: string;
  high: number;
  low: number;
  time: string;
}

export const getWeather = async (city: string): Promise<WeatherData> => {
  const response = await axiosClient.get("/weather", { params: { q: city } });

  const data = response.data;

  const localDate = new Date((data.dt + data.timezone) * 1000);

  return {
    temp: Math.round(data.main.temp),
    condition: data.weather[0].main,
    high: Math.round(data.main.temp_max),
    low: Math.round(data.main.temp_min),
    time: localDate.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
};

interface OWMWeatherItem {
  dt: number;
  main: { temp: number; temp_min: number; temp_max: number };
  weather: { main: string; description: string; icon: string }[];
  clouds: { all: number };
  wind: { speed: number; deg: number };
  pop?: number;
  rain?: { "3h": number };
  snow?: { "3h": number };
}

interface OWMForecastResponse {
  list: OWMWeatherItem[];
  city: { id: number; name: string; country: string; timezone: number };
  cod: string;
  cnt: number;
  message: number;
}

export async function getWeatherDetails(city: string): Promise<WeatherDetails> {
  const res = await axiosClient.get<OWMForecastResponse>("/forecast", {
    params: { q: city },
  });

  const data = res.data;

  const currentData = data.list[0];

  const current = {
    temp: currentData.main.temp,
    icon: currentData.weather[0].icon,
    description: currentData.weather[0].description,
    clouds: currentData.clouds.all,
    wind: {
      speed: currentData.wind.speed,
      direction: currentData.wind.deg,
    },
    precipitation: {
      probability: Math.round((currentData.pop ?? 0) * 100),
      type: currentData.rain ? "rain" : currentData.snow ? "snow" : "none",
      amount: currentData.rain?.["3h"] ?? currentData.snow?.["3h"] ?? 0,
    },
  };

  const forecast = data.list
    .filter((_, idx) => idx % 8 === 0)
    .map((d) => ({
      date: new Date(d.dt * 1000).toLocaleDateString(),
      temp: d.main.temp,
      icon: d.weather[0].icon,
      description: d.weather[0].description,
    }));

  return { current, forecast };
}
