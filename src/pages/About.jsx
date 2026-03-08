import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-header">
        <h1>About TravelApp</h1>
        <p>Your ultimate travel companion for discovering cities around the world</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>What We Do</h2>
          <p>
            TravelApp helps you explore cities like never before. Get real-time weather updates,
            discover exciting events, and browse beautiful photos of your favorite destinations.
            Whether you're planning a trip or just curious about a city, we've got you covered.
          </p>
        </section>

        <section className="about-section">
          <h2>Features</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🌤️</div>
              <h3>Real-time Weather</h3>
              <p>Current weather conditions and 5-day forecast for any city</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🎉</div>
              <h3>Local Events</h3>
              <p>Discover concerts, sports, and cultural events happening in the city</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🖼️</div>
              <h3>City Gallery</h3>
              <p>Beautiful high-quality photos from Unsplash</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⭐</div>
              <h3>Save Favorites</h3>
              <p>Create an account to save your favorite cities and events</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Technologies Used</h2>
          <div className="tech-stack">
            <div className="tech-item">
              <span className="tech-name">React</span>
              <span className="tech-desc">Frontend framework</span>
            </div>
            <div className="tech-item">
              <span className="tech-name">React Router</span>
              <span className="tech-desc">Navigation</span>
            </div>
            <div className="tech-item">
              <span className="tech-name">Axios</span>
              <span className="tech-desc">API calls</span>
            </div>
            <div className="tech-item">
              <span className="tech-name">OpenWeather API</span>
              <span className="tech-desc">Weather data</span>
            </div>
            <div className="tech-item">
              <span className="tech-name">Ticketmaster API</span>
              <span className="tech-desc">Events data</span>
            </div>
            <div className="tech-item">
              <span className="tech-name">Unsplash API</span>
              <span className="tech-desc">City photos</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;