import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getWeatherByCity } from '../services/weatherApi';
import { getCityPhotos } from '../services/galleryApi';
import './Trending.css';

const Trending = () => {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [timeframe, setTimeframe] = useState('week');

  const popularCities = [
    { name: 'New York', country: 'USA', attractions: 150 },
    { name: 'London', country: 'UK', attractions: 142 },
    { name: 'Tokyo', country: 'Japan', attractions: 138 },
    { name: 'Paris', country: 'France', attractions: 135 },
    { name: 'Dubai', country: 'UAE', attractions: 128 },
    { name: 'Sydney', country: 'Australia', attractions: 125 },
    { name: 'Rome', country: 'Italy', attractions: 122 },
    { name: 'Barcelona', country: 'Spain', attractions: 118 },
    { name: 'Singapore', country: 'Singapore', attractions: 115 },
    { name: 'Istanbul', country: 'Turkey', attractions: 112 },
    { name: 'Los Angeles', country: 'USA', attractions: 108 },
    { name: 'Berlin', country: 'Germany', attractions: 105 }
  ];

  useEffect(() => {
    const fetchCitiesData = async () => {
      setLoading(true);
      try {
        const citiesData = await Promise.all(
          popularCities.map(async (city) => {
            try {
              const [weather, photos] = await Promise.all([
                getWeatherByCity(city.name),
                getCityPhotos(city.name)
              ]);
              
              return {
                ...city,
                weather: {
                  temp: Math.round(weather.main.temp),
                  condition: weather.weather[0].main,
                  icon: weather.weather[0].icon
                },
                image: photos[0]?.urls?.regular || 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400',
                searchVolume: Math.floor(Math.random() * 10000) + 5000
              };
            } catch (error) {
              return {
                ...city,
                weather: { temp: '--', condition: 'Unknown' },
                image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400',
                searchVolume: Math.floor(Math.random() * 10000) + 5000
              };
            }
          })
        );
        
        const sorted = citiesData.sort((a, b) => b.searchVolume - a.searchVolume);
        setCities(sorted);
      } catch (error) {
        console.error('Error fetching cities:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCitiesData();
  }, []);

  const filteredCities = cities.filter(city => {
    if (filter === 'all') return true;
    if (filter === 'europe') return ['UK', 'France', 'Italy', 'Spain', 'Germany'].includes(city.country);
    if (filter === 'asia') return ['Japan', 'UAE', 'Singapore', 'Turkey'].includes(city.country);
    if (filter === 'americas') return ['USA', 'Canada', 'Brazil'].includes(city.country);
    if (filter === 'oceania') return ['Australia'].includes(city.country);
    return true;
  });

  const getTrendBadge = (index) => {
    if (index === 0) return { text: '🔥 Hottest', class: 'hot' };
    if (index === 1) return { text: '⭐ Trending #2', class: 'trending' };
    if (index === 2) return { text: '📈 Rising', class: 'rising' };
    return null;
  };

  if (loading) {
    return (
      <div className="trending-loading">
        <div className="loading-spinner"></div>
        <p>Loading trending destinations...</p>
      </div>
    );
  }

  return (
    <div className="trending-page">
      <div className="trending-header">
        <h1>Trending Destinations</h1>
        <p>Discover where the world is traveling right now</p>
      </div>

      <div className="trending-content">
        <div className="trending-filters">
          <div className="filter-tabs">
            <button 
              className={`filter-tab ${timeframe === 'today' ? 'active' : ''}`}
              onClick={() => setTimeframe('today')}
            >
              Today
            </button>
            <button 
              className={`filter-tab ${timeframe === 'week' ? 'active' : ''}`}
              onClick={() => setTimeframe('week')}
            >
              This Week
            </button>
            <button 
              className={`filter-tab ${timeframe === 'month' ? 'active' : ''}`}
              onClick={() => setTimeframe('month')}
            >
              This Month
            </button>
          </div>

          <div className="region-filters">
            <button 
              className={`region-filter ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`region-filter ${filter === 'europe' ? 'active' : ''}`}
              onClick={() => setFilter('europe')}
            >
              Europe
            </button>
            <button 
              className={`region-filter ${filter === 'asia' ? 'active' : ''}`}
              onClick={() => setFilter('asia')}
            >
              Asia
            </button>
            <button 
              className={`region-filter ${filter === 'americas' ? 'active' : ''}`}
              onClick={() => setFilter('americas')}
            >
              Americas
            </button>
            <button 
              className={`region-filter ${filter === 'oceania' ? 'active' : ''}`}
              onClick={() => setFilter('oceania')}
            >
              Oceania
            </button>
          </div>
        </div>

        <div className="trending-stats">
          <div className="stat-card">
            <span className="stat-value">{filteredCities.length}</span>
            <span className="stat-label">Destinations</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">
              {filteredCities.reduce((sum, city) => sum + city.attractions, 0)}
            </span>
            <span className="stat-label">Attractions</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">
              {filteredCities.reduce((sum, city) => sum + city.searchVolume, 0).toLocaleString()}
            </span>
            <span className="stat-label">Searches</span>
          </div>
        </div>

        <div className="trending-grid">
          {filteredCities.map((city, index) => {
            const badge = getTrendBadge(index);
            return (
              <div key={city.name} className="trending-card">
                <div className="card-image">
                  <img src={city.image} alt={city.name} />
                  {badge && (
                    <div className={`trend-badge ${badge.class}`}>
                      {badge.text}
                    </div>
                  )}
                  <div className="card-rank">#{index + 1}</div>
                </div>
                
                <div className="card-content">
                  <div className="card-header">
                    <h3>{city.name}</h3>
                    <span className="country">{city.country}</span>
                  </div>

                  <div className="card-stats">
                    <div className="stat">
                      <span className="stat-icon">🌡️</span>
                      <span>{city.weather.temp}°C</span>
                    </div>
                    <div className="stat">
                      <span className="stat-icon">🏛️</span>
                      <span>{city.attractions}+ places</span>
                    </div>
                    <div className="stat">
                      <span className="stat-icon">🔍</span>
                      <span>{city.searchVolume.toLocaleString()} searches</span>
                    </div>
                  </div>

                  <div className="card-actions">
                    <Link to={`/city/${city.name}`} className="view-btn">
                      Explore City
                    </Link>
                    <button className="save-btn">
                      <span className="save-icon">🤍</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Trending;