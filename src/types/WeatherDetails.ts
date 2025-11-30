export interface WeatherDetails {
  current: {
    temp: number;
    description: string;
    icon: string;
    precipitation: {
      probability: number;
      type: string;
      amount: number;
    };
    wind: {
      speed: number;
      direction: number;
    };
    clouds: number;
  };
  forecast: Array<{
    date: string;
    temp: number;
    description: string;
    icon: string;
  }>;
}
