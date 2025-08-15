'use client';

import { useEffect, useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

/**
 * A client-side React component to fetch and display a horizontally scrollable list
 * of recommended products.
 * * It fetches data from a protected backend endpoint, includes the user's authentication
 * token, handles various loading and error states, and filters products based on price.
 */
const RecommendedProducts = () => {
  // State variables for managing products, loading status, and any errors
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(''); // State to store and display error messages
  
  // A ref to the scrolling container element for programmatic scrolling
  const containerRef = useRef(null);

  // useEffect hook to perform data fetching when the component mounts
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Retrieve the JWT token from local storage
        const token = localStorage.getItem('token'); 
        if (!token) {
          throw new Error('Please log in to view recommended products.');
        }

        // Fetch recommended products from the API, including the authorization token
        const res = await fetch('https://customer-behaviour-app.onrender.com/recommendations/popular', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`, // Pass the JWT token for authentication
          },
        });

        // Check if the network response was successful
        if (!res.ok) {
          const errorData = await res.json();
          // Use the error message from the backend if available, otherwise use a generic message
          throw new Error(errorData.msg || `HTTP error! Status: ${res.status}`);
        }

        // Parse the JSON data from the response
        const data = await res.json();
        console.log('Fetched data:', data); // Log the data to inspect its structure

        // Process and format the fetched data
        const formattedProducts = Array.isArray(data.recommended_products)
          ? data.recommended_products
              // Filter products to only show those under a certain price
              .filter(product => Number(product.price) <= 10000) 
              // Map the raw product data to a consistent structure for the frontend
              .map(product => ({
                // Use product_id as the unique key
                id: product.product_id,
                // Construct the full image URL. The backend should return a relative path.
                main_image: `https://customer-behaviour-app.onrender.com/${product.main_image}`,
                title: product.title,
                price: product.price,
                stock: product.stock,
                // Assuming discount_price is the same as price if no discount is applied
                discount_price: product.price, 
              }))
          : [];

        // Update the state with the formatted products
        setProducts(formattedProducts);
        setError(''); // Clear any previous errors on success
      } catch (error) {
        // Log the full error to the browser's console for detailed debugging
        console.error('Error fetching products:', error);
        // Set the error state with a user-friendly message
        setError(error.message); 
        setProducts([]); // Clear the products list on error
      } finally {
        // Set loading to false once the fetch operation is complete (success or failure)
        setLoading(false);
      }
    };

    // Call the fetch function when the component mounts
    fetchProducts();
  }, []); // Empty dependency array ensures this runs only once

  // Function to handle horizontal scrolling of the product container
  const scroll = (direction) => {
    const container = containerRef.current;
    if (container) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Render the component UI based on the current state (loading, error, or data)
  return (
    <div className="relative bg-white p-6 shadow-md rounded-md mt-8 mx-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Recommended Products for you</h2>

      {loading ? (
        // Show a loading indicator while fetching data
        <div className="text-center text-gray-500 py-10">Loading products...</div>
      ) : error ? (
        // Display an error message if the fetch failed
        <div className="text-center text-red-500 py-10">{error}</div>
      ) : products.length === 0 ? (
        // Show a message if no products are returned
        <div className="text-center text-gray-500 py-10">No products available for now</div>
      ) : (
        // Render the product list and scroll buttons if products exist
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
            {/* Map over the products to display them */}
            {products.map((product) => (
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
      )}
    </div>
  );
};

export default RecommendedProducts;
