import React from 'react';
import { Link } from 'react-router-dom';
import './CityCard.css';

const CityCard = ({ city, image, weather, isFavorite, onToggleFavorite }) => {
  return (
    <div className="city-card">
      <img src={image} alt={city} className="city-image" />
      <div className="city-info">
        <h3>{city}</h3>
        {weather && (
          <div className="weather-info">
            <span>{weather.temp}°C</span>
            <span>{weather.description}</span>
          </div>
        )}
        <div className="card-actions">
          <Link to={`/city/${city}`} className="view-btn">View Details</Link>
          {onToggleFavorite && (
            <button 
              onClick={() => onToggleFavorite(city)}
              className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            >
              {isFavorite ? '❤️' : '🤍'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CityCard;