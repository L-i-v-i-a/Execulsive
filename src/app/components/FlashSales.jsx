'use client';

import { useEffect, useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from "next/link";

const FlashSale = () => {
  // State for products, loading status, and a ref for the scroll container
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    // Asynchronous function to fetch products from the API
    const fetchProducts = async () => {
      try {
        // Log the API call for debugging
        console.log('Fetching products from API...');

        // Fetch the data from the backend endpoint
        const res = await fetch('https://customer-behaviour-app.onrender.com/admin/get-products', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        // Handle non-OK HTTP responses
        if (!res.ok) {
          // Check for a JSON response body
          const errorData = await res.json();
          throw new Error(`HTTP error! status: ${res.status}, message: ${errorData.message || 'Unknown error'}`);
        }
        
        // Parse the JSON data from the response
        const data = await res.json();
        console.log('Fetched data successfully:', data);

        // A robust way to handle different potential API response formats
        if (Array.isArray(data)) {
          setProducts(data);
        } else if (data && Array.isArray(data.products)) {
          setProducts(data.products);
        } else {
          console.error('API response is not in the expected format (array or object with a "products" array).');
          setProducts([]);
        }

      } catch (error) {
        // Log the error to the console for debugging
        console.error('Error fetching products:', error);
      } finally {
        // Set loading to false regardless of success or failure
        setLoading(false);
      }
    };
    
    // Call the fetch function when the component mounts
    fetchProducts();
  }, []); // The empty dependency array ensures this effect runs only once

  // Function to handle horizontal scrolling of the product list
  const scroll = (direction) => {
    const container = containerRef.current;
    if (container) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-white p-6 shadow-md rounded-md mt-8 mx-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Flash Sales</h2>

      {loading ? (
        <div className="text-center text-gray-500 py-10">Loading products...</div>
      ) : products.length > 0 ? (
        <div className="relative">
          {/* Scroll Buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 z-10 bg-white text-black border rounded-full shadow-md p-2 hover:bg-gray-100"
          >
            <ChevronLeft size={24} />
          </button>

          <div
            ref={containerRef}
            className="flex overflow-x-auto gap-4 scrollbar-hide scroll-smooth"
            style={{ overflowY: 'hidden', scrollbarWidth: 'none' }}
          >
            {/* Map through the fetched products to render each one */}
            {products.map((product) => (
              // Ensure product.id is a string, which is the standard for MongoDB ObjectIds
              <Link href={`/product/${product.id}`} key={product.id}>
                <div
                  className="min-w-[260px] border rounded-md shadow-sm p-4 bg-white flex-shrink-0"
                >
                  <Image
                    src={product.main_image}
                    alt={product.title}
                    width={100}
                    height={100}
                    className="object-cover w-full h-40 rounded-md"
                  />
                  <h3 className="mt-2 text-sm text-gray-800 font-semibold">{product.title}</h3>
                  <h3 className="mt-2 text-sm text-slate-800 mb-2 font-semibold">
                    <span className='text-red-900'>Quantity: {product.stock}</span>
                  </h3>
                  {/* Safely handle the price display */}
                  <p className="text-teal-800 font-bold">
                    ₦{Number(product.price).toLocaleString('en-NG')}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <button
            onClick={() => scroll('right')}
            className="absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 z-10 bg-white text-black border rounded-full shadow-md p-2 hover:bg-gray-100"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      ) : (
        <div className="text-center text-gray-500 py-10">No products found.</div>
      )}
    </div>
  );
};

export default FlashSale;