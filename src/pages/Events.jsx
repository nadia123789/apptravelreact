import React, { useState, useEffect } from 'react';
import { getEventsByCity } from '../services/eventsApi';
import './Events.css';

const Events = () => {
  const [searchCity, setSearchCity] = useState('');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchCity.trim()) return;

    setLoading(true);
    try {
      const eventsData = await getEventsByCity(searchCity);
      setEvents(eventsData);
    } catch (error) {
      console.error('Error searching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter(event => {
    if (filter === 'all') return true;
    return event.classifications?.[0]?.segment?.name?.toLowerCase() === filter.toLowerCase();
  });

  const categories = ['all', 'music', 'sports', 'arts', 'theatre'];

  return (
    <div className="events-page">
      <h1>Find Events</h1>
      
      <form onSubmit={handleSearch} className="event-search">
        <input
          type="text"
          placeholder="Enter city name..."
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          className="event-search-input"
        />
        <button type="submit" className="event-search-btn">Search Events</button>
      </form>

      {events.length > 0 && (
        <div className="filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      )}

      {loading && <div className="loading">Searching events...</div>}

      {!loading && filteredEvents.length > 0 && (
        <div className="events-grid">
          {filteredEvents.map((event, index) => (
            <div key={index} className="event-card">
              {event.images?.[0] && (
                <img 
                  src={event.images[0].url} 
                  alt={event.name}
                  className="event-image"
                />
              )}
              <div className="event-info">
                <h3>{event.name}</h3>
                <p className="event-date">
                  {new Date(event.dates.start.dateTime).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
                <p className="event-venue">
                  📍 {event._embedded?.venues[0]?.name}
                </p>
                {event.classifications?.[0] && (
                  <p className="event-category">
                    🏷️ {event.classifications[0].segment.name}
                  </p>
                )}
                {event.info && <p className="event-description">{event.info.substring(0, 100)}...</p>}
                <a 
                  href={event.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="event-link"
                >
                  Get Tickets
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && searchCity && filteredEvents.length === 0 && (
        <p className="no-results">No events found for this city.</p>
      )}
    </div>
  );
};

export default Events;