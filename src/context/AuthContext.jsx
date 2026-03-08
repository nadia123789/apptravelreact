import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const login = (userData) => {
    // Simulate login - in real app, this would validate with backend
    setIsLoggedIn(true);
    setUser(userData);
    // Load user's favorites from localStorage
    const savedFavorites = localStorage.getItem(`favorites_${userData.email}`);
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setFavorites([]);
  };

  const register = (userData) => {
    // Simulate registration
    setIsLoggedIn(true);
    setUser(userData);
    setFavorites([]);
  };

  const toggleFavorite = (city) => {
    setFavorites(prev => {
      const newFavorites = prev.includes(city)
        ? prev.filter(c => c !== city)
        : [...prev, city];
      
      // Save to localStorage if user is logged in
      if (user) {
        localStorage.setItem(`favorites_${user.email}`, JSON.stringify(newFavorites));
      }
      
      return newFavorites;
    });
  };

  const value = {
    isLoggedIn,
    user,
    favorites,
    login,
    logout,
    register,
    toggleFavorite
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};