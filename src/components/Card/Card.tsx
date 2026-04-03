
import dayjs from "dayjs";

import "./Card.css"

// import type weather from app
import type { Weather } from "../../App";

type CardProps={
  data: Weather | null
}

function Card({data}: CardProps) {
  if(data===null) return null
  const today = dayjs().format("dddd, MMM D")

  return (
    <>
      {/* <!-- MAIN WEATHER CARD (show when weather data exists) --> */}
      <div className="main-card">
        <div className="city-row">
          <div>
            <div className="city-name">{data.name}</div>
            <div className="city-country">{today}</div>
          </div>
          {/* <!-- replace with openweathermap icon img --> */}
          <img
            className="weather-icon"
            src="https://openweathermap.org/img/wn/02d@2x.png"
            alt="weather icon"
          />
        </div>

        <div className="temp-block">
          <span className="temp-main">{Math.round(data.main.temp)}</span>
          <span className="temp-unit">°C</span>
          <div className="condition">{data.weather.map(condition=><span key={condition.id}>{condition.description}</span>)}</div>
        </div>

        <div className="stats-grid">
          <div className="stat">
            <div className="stat-label">Humidity</div>
            <div className="stat-value">{data.main.humidity}%</div>
          </div>
          <div className="stat">
            <div className="stat-label">Wind</div>
            <div className="stat-value">{data.wind.speed} km/h</div>
          </div>
          <div className="stat">
            <div className="stat-label">Feels like</div>
            <div className="stat-value">{Math.round(data.main.feels_like)}°C</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Card