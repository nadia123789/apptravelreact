import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ weather, forecast }) => {
  if (!weather) return null;

  return (
    <div className="weather-container">
      <div className="current-weather">
        <h2>Current Weather</h2>
        <div className="weather-main">
          <img 
            src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />
          <div className="weather-details">
            <span className="temperature">{Math.round(weather.main.temp)}°C</span>
            <span className="description">{weather.weather[0].description}</span>
          </div>
        </div>
        <div className="weather-stats">
          <div>Humidity: {weather.main.humidity}%</div>
          <div>Wind: {weather.wind.speed} m/s</div>
          <div>Feels like: {Math.round(weather.main.feels_like)}°C</div>
        </div>
      </div>

      {forecast && (
        <div className="forecast">
          <h3>5-Day Forecast</h3>
          <div className="forecast-list">
            {forecast.list.filter((item, index) => index % 8 === 0).map((day, idx) => (
              <div key={idx} className="forecast-item">
                <span>{new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}</span>
                <img 
                  src={`http://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                  alt={day.weather[0].description}
                />
                <span>{Math.round(day.main.temp)}°C</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherCard;