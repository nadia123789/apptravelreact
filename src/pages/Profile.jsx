import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('cities');
  
  // Add state for showing add forms
  const [showAddCityForm, setShowAddCityForm] = useState(false);
  const [showAddEventForm, setShowAddEventForm] = useState(false);
  
  // Form states
  const [newCity, setNewCity] = useState({
    name: '',
    country: '',
    image: ''
  });
  
  const [newEvent, setNewEvent] = useState({
    name: '',
    city: '',
    date: '',
    category: '',
    venue: ''
  });

  const [savedCities, setSavedCities] = useState([
    { id: 1, name: 'Paris', country: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400', savedDate: '2025-02-15' },
    { id: 2, name: 'Tokyo', country: 'Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400', savedDate: '2025-02-10' },
    { id: 3, name: 'Barcelona', country: 'Spain', image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400', savedDate: '2025-02-05' },
    { id: 4, name: 'Rome', country: 'Italy', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400', savedDate: '2025-01-28' }
  ]);

  const [savedEvents, setSavedEvents] = useState([
    { id: 1, name: 'Coldplay Concert', city: 'Paris', date: '2025-03-15', category: 'Music', venue: 'Accor Arena' },
    { id: 2, name: 'FC Barcelona Match', city: 'Barcelona', date: '2025-04-02', category: 'Sports', venue: 'Camp Nou' },
    { id: 3, name: 'Tokyo Food Festival', city: 'Tokyo', date: '2025-05-10', category: 'Food', venue: 'Yoyogi Park' }
  ]);

  // Function to generate a reliable city image
  const generateCityImage = (cityName, countryName) => {
    // Clean the city name for URL
    const cleanName = cityName.toLowerCase().replace(/\s+/g, '-');
    
    // Array of reliable image sources (fallbacks)
    const imageSources = [
      // Pexels API (free, reliable)
      `https://images.pexels.com/photos/unsplash/${cleanName}-city.jpg`,
      
      // Placekitten as ultimate fallback (always works)
      `https://placekitten.com/400/300`,
      
      // Picsum photos (reliable)
      `https://picsum.photos/400/300?${cleanName}`,
      
      // Unsplash with correct format
      `https://source.unsplash.com/400x300/?${encodeURIComponent(cityName)}`,
      
      // Placeholder with city name
      `https://via.placeholder.com/400x300/667eea/ffffff?text=${encodeURIComponent(cityName)}`
    ];
    
    // For demo purposes, we'll use a combination of reliable sources
    // In production, you'd want to use a proper image API
    
    // Use different images based on city name for consistency
    const cityImages = {
      'london': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400',
      'new york': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400',
      'tokyo': 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400',
      'paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400',
      'barcelona': 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400',
      'rome': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400',
      'dubai': 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400',
      'sydney': 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400',
      'amsterdam': 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=400',
      'berlin': 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=400'
    };
    
    // Check if we have a predefined image for this city
    const cityKey = cityName.toLowerCase();
    if (cityImages[cityKey]) {
      return cityImages[cityKey];
    }
    
    // Otherwise return a placeholder with city name
    return `https://via.placeholder.com/400x300/667eea/ffffff?text=${encodeURIComponent(cityName)}+City`;
  };

  const handleRemoveCity = (cityId) => {
    if (window.confirm('Are you sure you want to remove this city?')) {
      setSavedCities(savedCities.filter(city => city.id !== cityId));
    }
  };

  const handleRemoveEvent = (eventId) => {
    if (window.confirm('Are you sure you want to remove this event?')) {
      setSavedEvents(savedEvents.filter(event => event.id !== eventId));
    }
  };

  const handleAddCity = () => {
    setShowAddCityForm(true);
  };

  const handleCitySubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!newCity.name || !newCity.country) {
      alert('Please fill in all required fields');
      return;
    }

    // Generate image URL
    let imageUrl;
    if (newCity.image) {
      // Use user-provided image
      imageUrl = newCity.image;
    } else {
      // Auto-generate image
      imageUrl = generateCityImage(newCity.name, newCity.country);
    }
    
    const cityToAdd = {
      id: Date.now(),
      name: newCity.name,
      country: newCity.country,
      image: imageUrl,
      savedDate: new Date().toISOString().split('T')[0]
    };
    
    setSavedCities([...savedCities, cityToAdd]);
    setShowAddCityForm(false);
    setNewCity({ name: '', country: '', image: '' });
    
    alert(`${newCity.name} added to your cities!`);
  };

  const handleAddEvent = () => {
    setShowAddEventForm(true);
  };

  const handleEventSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!newEvent.name || !newEvent.city || !newEvent.date) {
      alert('Please fill in all required fields');
      return;
    }
    
    const eventToAdd = {
      id: Date.now(),
      name: newEvent.name,
      city: newEvent.city,
      date: newEvent.date,
      category: newEvent.category || 'Other',
      venue: newEvent.venue || 'TBD'
    };
    
    setSavedEvents([...savedEvents, eventToAdd]);
    setShowAddEventForm(false);
    setNewEvent({ name: '', city: '', date: '', category: '', venue: '' });
    
    alert(`${newEvent.name} added to your events!`);
  };

  const cancelAdd = () => {
    setShowAddCityForm(false);
    setShowAddEventForm(false);
    setNewCity({ name: '', country: '', image: '' });
    setNewEvent({ name: '', city: '', date: '', category: '', venue: '' });
  };

  const handleInputChange = (e, type) => {
    const { name, value } = e.target;
    if (type === 'city') {
      setNewCity(prev => ({ ...prev, [name]: value }));
    } else {
      setNewEvent(prev => ({ ...prev, [name]: value }));
    }
  };

  // Handle image error - fallback to placeholder
  const handleImageError = (e, cityName) => {
    e.target.onerror = null; // Prevent infinite loop
    e.target.src = `https://via.placeholder.com/400x300/667eea/ffffff?text=${encodeURIComponent(cityName)}+City`;
  };

  return (
    <div className="profile-page">
      {/* Cover Image */}
      <div className="profile-cover">
        <div className="cover-image"></div>
      </div>

      <div className="profile-container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar-large">
            <span>👤</span>
          </div>
          
          <div className="profile-info">
            <h1>{user?.name || 'Travel Explorer'}</h1>
            <p className="profile-email">{user?.email || 'explorer@travel.com'}</p>
          </div>

          <div className="profile-actions">
            <button className="edit-profile-btn">✏️ Edit Profile</button>
            <button onClick={logout} className="logout-profile-btn">
              Sign Out
            </button>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="profile-tabs">
          <button 
            className={`tab ${activeTab === 'cities' ? 'active' : ''}`}
            onClick={() => setActiveTab('cities')}
          >
            Saved Cities ({savedCities.length})
          </button>
          <button 
            className={`tab ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            Saved Events ({savedEvents.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'cities' && (
            <div className="cities-section">
              <div className="section-header">
                <h2>My Cities</h2>
                <button onClick={handleAddCity} className="add-btn">
                  + Add City
                </button>
              </div>
              
              {/* Add City Form */}
              {showAddCityForm && (
                <div className="add-form-overlay">
                  <div className="add-form">
                    <h3>Add New City</h3>
                    <form onSubmit={handleCitySubmit}>
                      <div className="form-group">
                        <label>City Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={newCity.name}
                          onChange={(e) => handleInputChange(e, 'city')}
                          placeholder="e.g., London"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Country *</label>
                        <input
                          type="text"
                          name="country"
                          value={newCity.country}
                          onChange={(e) => handleInputChange(e, 'city')}
                          placeholder="e.g., United Kingdom"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Image URL (optional)</label>
                        <input
                          type="url"
                          name="image"
                          value={newCity.image}
                          onChange={(e) => handleInputChange(e, 'city')}
                          placeholder="https://example.com/image.jpg"
                        />
                        <small>Leave empty for auto-generated image</small>
                      </div>
                      <div className="form-group">
                        <label>Image Preview</label>
                        <div className="image-preview">
                          {newCity.image ? (
                            <img 
                              src={newCity.image} 
                              alt="Preview" 
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://via.placeholder.com/200x150/667eea/ffffff?text=Invalid+URL';
                              }}
                            />
                          ) : newCity.name ? (
                            <img 
                              src={generateCityImage(newCity.name, newCity.country)}
                              alt="Auto-generated preview"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = `https://via.placeholder.com/200x150/667eea/ffffff?text=${encodeURIComponent(newCity.name)}+City`;
                              }}
                            />
                          ) : (
                            <div className="preview-placeholder">
                              <span>🖼️</span>
                              <p>Image preview will appear here</p>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="form-actions">
                        <button type="submit" className="save-btn">Save City</button>
                        <button type="button" onClick={cancelAdd} className="cancel-btn">Cancel</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
              
              <div className="cities-grid">
                {savedCities.map(city => (
                  <div key={city.id} className="city-card">
                    <div className="city-card-image">
                      <img 
                        src={city.image} 
                        alt={city.name}
                        onError={(e) => handleImageError(e, city.name)}
                      />
                      <button 
                        onClick={() => handleRemoveCity(city.id)}
                        className="remove-btn"
                        title="Remove city"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="city-card-info">
                      <h3>{city.name}</h3>
                      <p className="city-country">{city.country}</p>
                      <span className="saved-date">
                        Saved {new Date(city.savedDate).toLocaleDateString()}
                      </span>
                      <Link to={`/city/${city.name}`} className="view-link">
                        View Details →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'events' && (
            <div className="events-section">
              <div className="section-header">
                <h2>My Events</h2>
                <button onClick={handleAddEvent} className="add-btn">
                  + Add Event
                </button>
              </div>
              
              {/* Add Event Form */}
              {showAddEventForm && (
                <div className="add-form-overlay">
                  <div className="add-form">
                    <h3>Add New Event</h3>
                    <form onSubmit={handleEventSubmit}>
                      <div className="form-group">
                        <label>Event Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={newEvent.name}
                          onChange={(e) => handleInputChange(e, 'event')}
                          placeholder="e.g., Music Festival"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>City *</label>
                        <input
                          type="text"
                          name="city"
                          value={newEvent.city}
                          onChange={(e) => handleInputChange(e, 'event')}
                          placeholder="e.g., London"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Date *</label>
                        <input
                          type="date"
                          name="date"
                          value={newEvent.date}
                          onChange={(e) => handleInputChange(e, 'event')}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Category</label>
                        <select
                          name="category"
                          value={newEvent.category}
                          onChange={(e) => handleInputChange(e, 'event')}
                        >
                          <option value="">Select category</option>
                          <option value="Music">Music</option>
                          <option value="Sports">Sports</option>
                          <option value="Food">Food</option>
                          <option value="Arts">Arts</option>
                          <option value="Festival">Festival</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Venue</label>
                        <input
                          type="text"
                          name="venue"
                          value={newEvent.venue}
                          onChange={(e) => handleInputChange(e, 'event')}
                          placeholder="e.g., Wembley Stadium"
                        />
                      </div>
                      <div className="form-actions">
                        <button type="submit" className="save-btn">Save Event</button>
                        <button type="button" onClick={cancelAdd} className="cancel-btn">Cancel</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
              
              <div className="events-list">
                {savedEvents.map(event => (
                  <div key={event.id} className="event-card">
                    <div className="event-category">{event.category}</div>
                    <h3>{event.name}</h3>
                    <div className="event-details">
                      <p className="event-venue">
                        <span>📍</span> {event.venue}
                      </p>
                      <p className="event-city">
                        <span>🏙️</span> {event.city}
                      </p>
                      <p className="event-date">
                        <span>📅</span> {new Date(event.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    <div className="event-actions">
                      <Link to={`/event/${event.id}`} className="view-link">
                        View Details
                      </Link>
                      <button 
                        onClick={() => handleRemoveEvent(event.id)}
                        className="remove-event-btn"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;