import React, { useState, useEffect } from 'react';
import CityCard from '../components/CityCard';
import { getWeatherByCity } from '../services/weatherApi';
import { getCityPhotos } from '../services/galleryApi';
import './Home.css';

const Home = () => {
  const [trendingCities, setTrendingCities] = useState([]);
  const [loading, setLoading] = useState(true);

  const popularCities = ['New York', 'London', 'Tokyo', 'Paris', 'Dubai', 'Sydney'];

  useEffect(() => {
    const fetchTrendingData = async () => {
      try {
        const citiesData = await Promise.all(
          popularCities.map(async (city) => {
            const [weather, photos] = await Promise.all([
              getWeatherByCity(city),
              getCityPhotos(city)
            ]);
            
            return {
              name: city,
              weather: {
                temp: weather.main.temp,
                description: weather.weather[0].description
              },
              image: photos[0]?.urls?.regular || 'https://via.placeholder.com/400x300'
            };
          })
        );
        setTrendingCities(citiesData);
      } catch (error) {
        console.error('Error fetching trending data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingData();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="home-hero-section">
        <div className="home-hero-content">
          <h1>Discover Amazing Cities</h1>
          <p>Explore weather, events, and beautiful photos from cities around the world</p>
          <button className="home-cta-button">Start Exploring</button>
        </div>
        <div className="home-hero-stats">
          <div className="home-stat-item">
            <span className="home-stat-number">500+</span>
            <span className="home-stat-label">Cities</span>
          </div>
          <div className="home-stat-item">
            <span className="home-stat-number">10K+</span>
            <span className="home-stat-label">Photos</span>
          </div>
          <div className="home-stat-item">
            <span className="home-stat-number">24/7</span>
            <span className="home-stat-label">Weather Updates</span>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="home-trending-section">
        <div className="home-section-header">
          <h2>Trending Cities</h2>
          <p>Most popular destinations right now</p>
        </div>
        {loading ? (
          <div className="home-loading-container">
            <div className="home-loading-spinner"></div>
            <p>Loading amazing cities...</p>
          </div>
        ) : (
          <div className="home-cities-grid">
            {trendingCities.map((city, index) => (
              <CityCard
                key={index}
                city={city.name}
                image={city.image}
                weather={city.weather}
              />
            ))}
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="home-features-section">
        <h2>Why Choose CityExplorer?</h2>
        <div className="home-features-grid">
          <div className="home-feature-card">
            <div className="home-feature-icon">🌤️</div>
            <h3>Real-time Weather</h3>
            <p>Get accurate, up-to-date weather information for any city worldwide</p>
          </div>
          <div className="home-feature-card">
            <div className="home-feature-icon">📸</div>
            <h3>Beautiful Gallery</h3>
            <p>Explore stunning photos from cities around the globe</p>
          </div>
          <div className="home-feature-card">
            <div className="home-feature-icon">📍</div>
            <h3>Local Events</h3>
            <p>Discover events and activities happening in your favorite cities</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="home-footer-content">
          <div className="home-footer-section">
            <h3>CityExplorer</h3>
            <p>Discover the world's most amazing cities with real-time weather and beautiful photography.</p>
            <div className="home-social-links">
              <a href="#" className="home-social-link">📱</a>
              <a href="#" className="home-social-link">💬</a>
              <a href="#" className="home-social-link">📷</a>
              <a href="#" className="home-social-link">🐦</a>
            </div>
          </div>
          
          <div className="home-footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/gallery">Gallery</a></li>
              <li><a href="/weather">Weather</a></li>
              <li><a href="/about">About Us</a></li>
            </ul>
          </div>
          
          <div className="home-footer-section">
            <h4>Popular Cities</h4>
            <ul>
              <li><a href="/city/new-york">New York</a></li>
              <li><a href="/city/london">London</a></li>
              <li><a href="/city/tokyo">Tokyo</a></li>
              <li><a href="/city/paris">Paris</a></li>
              <li><a href="/city/dubai">Dubai</a></li>
              <li><a href="/city/sydney">Sydney</a></li>
            </ul>
          </div>
          
          <div className="home-footer-section">
            <h4>Contact Info</h4>
            <ul className="home-contact-info">
              <li>📧 info@cityexplorer.com</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>📍 123 Explorer Street, NY 10001</li>
            </ul>
          </div>
        </div>
        
        <div className="home-footer-bottom">
          <p>&copy; 2024 CityExplorer. All rights reserved. | 
            <a href="/privacy">Privacy Policy</a> | 
            <a href="/terms">Terms of Service</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;