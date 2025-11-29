import axios from 'axios';
import { jwtDecode } from 'jwt-decode'; // Corrected import

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api/auth';
const TOKEN_KEY = 'authToken'; // Changed from 'user' to 'authToken' for clarity

const register = async (username, email, password) => {
  const response = await axios.post(`${API_URL}/register`, {
    username,
    email,
    password,
  });
  if (response.data.token) {
    localStorage.setItem(TOKEN_KEY, response.data.token);
  }
  return response.data; // Contains the token
};

const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, {
    email,
    password,
  });
  if (response.data.token) {
    localStorage.setItem(TOKEN_KEY, response.data.token);
  }
  return response.data; // Contains the token
};

const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
};

const getCurrentUser = () => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) {
    return null;
  }
  try {
    const decoded = jwtDecode(token); // Decodes the token
    // Check if token is expired (optional, jwtDecode doesn't do this by default)
    // if (decoded.exp * 1000 < Date.now()) {
    //   localStorage.removeItem(TOKEN_KEY);
    //   return null;
    // }
    return decoded.user; // The payload is { user: { id, username, role } }
  } catch (error) {
    console.error("Error decoding token:", error);
    localStorage.removeItem(TOKEN_KEY); // Remove invalid token
    return null;
  }
};

const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
}

const authService = {
  register,
  login,
  logout,
  getCurrentUser,
  getToken
};

export default authService;
