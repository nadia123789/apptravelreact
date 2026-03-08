import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiSearch, FiHome, FiTrendingUp, FiCalendar, FiInfo, FiUser, FiLogOut, FiLogIn, FiUserPlus, FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';

const Navbar = ({ isLoggedIn, onLogout }) => {
  const [searchInput, setSearchInput] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/city/${searchInput}`);
      setSearchInput('');
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          <span className="logo-text">CityScape<span className="logo-light">app</span></span>
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            <FiHome size={18} />
            <span>Home</span>
          </Link>
          <Link 
            to="/trending" 
            className={`nav-link ${location.pathname === '/trending' ? 'active' : ''}`}
          >
            <FiTrendingUp size={18} />
            <span>Trending</span>
          </Link>
          <Link 
            to="/events" 
            className={`nav-link ${location.pathname === '/events' ? 'active' : ''}`}
          >
            <FiCalendar size={18} />
            <span>Events</span>
          </Link>
          <Link 
            to="/about" 
            className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
          >
            <FiInfo size={18} />
            <span>About</span>
          </Link>
        </div>

        {/* Search Bar with Icon */}
        <form onSubmit={handleSearch} className="search-wrapper">
          <input
            type="text"
            placeholder="Search city..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            <FiSearch size={18} />
          </button>
        </form>

        {/* Auth Buttons */}
        <div className="auth-section">
          {isLoggedIn ? (
            <div className="user-menu">
              <Link to="/profile" className="profile-btn">
                <FiUser size={18} />
                <span className="username">Profile</span>
              </Link>
              <button onClick={onLogout} className="logout-btn">
                <FiLogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="login-btn">
                <FiLogIn size={16} />
                <span>Sign in</span>
              </Link>
              <Link to="/register" className="register-btn">
                <FiUserPlus size={16} />
                <span>Sign up</span>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-content">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
              <FiHome size={20} />
              <span>Home</span>
            </Link>
            <Link to="/trending" onClick={() => setIsMobileMenuOpen(false)}>
              <FiTrendingUp size={20} />
              <span>Trending</span>
            </Link>
            <Link to="/events" onClick={() => setIsMobileMenuOpen(false)}>
              <FiCalendar size={20} />
              <span>Events</span>
            </Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>
              <FiInfo size={20} />
              <span>About</span>
            </Link>
            
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mobile-search-form">
              <input
                type="text"
                placeholder="Search city..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="mobile-search-input"
              />
              <button type="submit" className="mobile-search-btn">
                <FiSearch size={18} />
              </button>
            </form>

            <div className="mobile-menu-divider"></div>
            
            {isLoggedIn ? (
              <>
                <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)}>
                  <FiUser size={20} />
                  <span>Profile</span>
                </Link>
                <button onClick={() => { onLogout(); setIsMobileMenuOpen(false); }}>
                  <FiLogOut size={20} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <FiLogIn size={20} />
                  <span>Sign in</span>
                </Link>
                <Link to="/register" onClick={() => setIsMobileMenuOpen(false)}>
                  <FiUserPlus size={20} />
                  <span>Sign up</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;