import { useEffect, useState } from "react";
import axios from "axios";

import Input from "./components/Input/Input.tsx";
import Card from "./components/Card/Card.tsx";
import NotFound from "./components/NotFound/NotFound.tsx";

import "./App.css";

const apiKey = import.meta.env.VITE_API_KEY;

export type Weather = {
  coord: {
    lon: number;
    lat: number;
  };
  weather: [
    {
      id: number;
      main: string;
      description: string;
      icon: string;
    },
  ];
  base: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
    sea_level: number;
    grnd_level: number;
  };
  visibility: number;
  wind: {
    speed: number;
    deg: number;
    gust: number;
  };
  rain?: {
    "1h": number;
  };
  clouds: {
    all: number;
  };
  dt: number;
  sys: {
    type: number;
    id: number;
    country: string;
    sunrise: number;
    sunset: number;
  };
  timezone: number;
  id: number;
  name: string;
  cod: number;
};

function App() {
  const [data, setData] = useState<Weather | null>(null);
  const [cityName, setCityName] = useState<string>("");
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const fetchOpenWeather = async () => {
      if (cityName === "") return;

      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`,
        );
        setData(response.data);
        setError(false)
      } catch {
        setError(true)
        setData(null)
      }
    };
    fetchOpenWeather();
  }, [cityName]);

  return (
    <div className="app">
      <Input setCityName={setCityName} />
      <Card data={data} />
      <NotFound data={data} error={error}/>
    </div>
  );
}

export default App;
