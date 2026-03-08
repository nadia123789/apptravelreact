import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import WeatherCard from '../components/WeatherCard';
import { getWeatherByCity, getWeatherForecast } from '../services/weatherApi';
import { getEventsByCity } from '../services/eventsApi';
import { getCityPhotos } from '../services/galleryApi';
import './CityDetails.css';

const CityDetails = () => {
  const { cityName } = useParams();
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [events, setEvents] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('weather');

  useEffect(() => {
    const fetchCityData = async () => {
      setLoading(true);
      try {
        const [weatherData, forecastData, eventsData, photosData] = await Promise.all([
          getWeatherByCity(cityName),
          getWeatherForecast(cityName),
          getEventsByCity(cityName),
          getCityPhotos(cityName)
        ]);
        
        setWeather(weatherData);
        setForecast(forecastData);
        setEvents(eventsData);
        setPhotos(photosData);
      } catch (error) {
        console.error('Error fetching city data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCityData();
  }, [cityName]);

  if (loading) {
    return <div className="loading">Loading city details...</div>;
  }

  return (
    <div className="city-details">
      <h1>{cityName}</h1>
      
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'weather' ? 'active' : ''}`}
          onClick={() => setActiveTab('weather')}
        >
          Weather
        </button>
        <button 
          className={`tab ${activeTab === 'events' ? 'active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          Events
        </button>
        <button 
          className={`tab ${activeTab === 'gallery' ? 'active' : ''}`}
          onClick={() => setActiveTab('gallery')}
        >
          Gallery
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'weather' && (
          <WeatherCard weather={weather} forecast={forecast} />
        )}

        {activeTab === 'events' && (
          <div className="events-section">
            <h2>Upcoming Events</h2>
            {events.length > 0 ? (
              <div className="events-list">
                {events.map((event, index) => (
                  <div key={index} className="event-card">
                    <h3>{event.name}</h3>
                    <p className="event-date">
                      {new Date(event.dates.start.dateTime).toLocaleDateString()}
                    </p>
                    <p className="event-venue">{event._embedded?.venues[0]?.name}</p>
                    {event.info && <p className="event-info">{event.info}</p>}
                    {event.url && (
                      <a href={event.url} target="_blank" rel="noopener noreferrer" className="event-link">
                        Get Tickets
                      </a>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p>No events found for this city.</p>
            )}
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="gallery-section">
            <h2>City Gallery</h2>
            <div className="gallery-grid">
              {photos.map((photo, index) => (
                <div key={index} className="gallery-item">
                  <img src={photo.urls.regular} alt={photo.alt_description} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CityDetails;