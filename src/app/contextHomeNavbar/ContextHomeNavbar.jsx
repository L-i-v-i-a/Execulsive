"use client";

import React, { createContext, useState, useEffect, useContext, useMemo } from 'react';

const HomeNavbarContext = createContext();

export const useHomeNavbar = () => {
  return useContext(HomeNavbarContext);
};

export const HomeNavbarProvider = ({ children }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://customer-behaviour-app.onrender.com/admin/get-products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setAllProducts(data.products || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Use useMemo to memoize allProducts and related values to prevent unnecessary recalculation
  const value = useMemo(() => ({
    allProducts,
    loading,
    error,
  }), [allProducts, loading, error]);

  return (
    <HomeNavbarContext.Provider value={value}>
      {children}
    </HomeNavbarContext.Provider>
  );
};

export default HomeNavbarProvider;