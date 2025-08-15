"use client";

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import HomeNavbar from '../components/HomeNavbar';
import Footer from '../components/Footer';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import ClipLoader from 'react-spinners/ClipLoader';

function SearchContent() {
  const [searchedProducts, setSearchedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('query') || '';
  const { addToCart } = useCart();

  const fetchProducts = async () => {
    setSearchedProducts([]);
    setLoading(true);

    try {
      const response = await fetch('https://customer-behaviour-app.onrender.com/admin/get-products');
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      const allFetchedProducts = data.products || [];

      const filteredProducts = filterProducts(allFetchedProducts, searchQuery);
      setSearchedProducts(filteredProducts);

      updateRecentSearches(filteredProducts);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = (products, query) => {
    return products.filter(product =>
      (product.title || '').toLowerCase().includes(query.toLowerCase()) ||
      (product.description || '').toLowerCase().includes(query.toLowerCase()) ||
      (product.category || '').toLowerCase().includes(query.toLowerCase())
    );
  };

  const updateRecentSearches = (filteredProducts) => {
    const recentSearches = JSON.parse(localStorage.getItem('recentSearches')) || [];
    const updatedRecentSearches = [...filteredProducts, ...recentSearches.filter(item => !filteredProducts.some(p => p.id === item.id))];
    localStorage.setItem('recentSearches', JSON.stringify(updatedRecentSearches.slice(0, 20)));
  };

  useEffect(() => {
    fetchProducts();
  }, [searchQuery]);

  const handleAddToCart = async (productId) => {
    const result = await addToCart(productId, 1);
    if (result.success) {
      alert('Product added to cart!');
    } else {
      alert(result.error || 'Failed to add to cart');
    }
  };

  const getProductUrl = (product) => {
    return `/product/${product.id}`;
  };

  return (
    <div>
      <HomeNavbar />
      <div className="lg:mt-32 text-black mb-2 mt-28 ml-5 mr-5 text-md">
        Results for <span className='font-bold text-black'>"{searchQuery}"</span> and other related items if found
      </div>
      <div>
        {loading ? (
          <div className="flex justify-center items-center h-screen">
            <ClipLoader color="#319795" size={50} aria-label="Loading Spinner" />
          </div>
        ) : error ? (
          <p className="ml-4 text-red-500">{error}</p>
        ) : (
          <>
            {searchedProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-1 p-1 mb-12">
                {searchedProducts.map((product) => (
                  <div key={product.id} className="bg-white shadow-md border rounded-md p-1.5 flex flex-col hover:bg-slate-100 transition duration-300 ease-in-out">
                    <Link href={getProductUrl(product)} className="flex flex-col flex-grow">
                      <img
                        className="w-full h-48 rounded object-cover mb-2"
                        src={product.main_image || '/placeholder-image.jpg'}
                        alt={product.title}
                      />
                      <h2 className="text-md text-center text-slate-500 font-bold mb-1">{product.title}</h2>
                      <p className="text-center mb-1 text-lg text-black font-semibold">
                        ₦{Number(product.price).toLocaleString('en-NG')}
                      </p>
                    </Link>
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      className="mt-auto cursor-pointer bg-black text-white px-4 py-2 rounded-md hover:bg-slate-700 text-md"
                    >
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className='ml-4'>No products found.</p>
            )}
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center items-center h-screen">
        <ClipLoader color="#319795" size={50} aria-label="Loading Spinner" />
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}