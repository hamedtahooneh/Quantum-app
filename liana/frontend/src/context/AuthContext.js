import React, { createContext, useState, useEffect, useContext } from 'react';
import authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(authService.getCurrentUser());

  const login = async (email, password) => {
    const data = await authService.login(email, password);
    setCurrentUser(authService.getCurrentUser()); // Update state after login
    return data; // Return full response for potential message handling
  };

  const register = async (username, email, password) => {
    const data = await authService.register(username, email, password);
    // No automatic login after register, user needs to login separately
    // setCurrentUser(authService.getCurrentUser());
    return data;
  };

  const logout = () => {
    authService.logout();
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
