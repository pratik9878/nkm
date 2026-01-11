// src/context/AuthContext.js
import React, { createContext, useState, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    // fake login
    const u = { id: '1', name: 'Pratik', email };
    setUser(u);
    await AsyncStorage.setItem('user', JSON.stringify(u));
  };

  const signup = async (name, email, password) => {
    const u = { id: '2', name, email };
    setUser(u);
    await AsyncStorage.setItem('user', JSON.stringify(u));
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);