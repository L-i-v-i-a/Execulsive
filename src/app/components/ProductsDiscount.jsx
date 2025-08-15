'use client';
import { useEffect, useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Link from "next/link";

const ProductsDiscount = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(''); // Added to display errors
  const containerRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // const token = localStorage.getItem('token'); // Retrieve token from localStorage
        // if (!token) {
        //   throw new Error('Please log in to view products');
        // }

        const res = await fetch('https://customer-behaviour-app.onrender.com/admin/get-products', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            // 'Authorization': `Bearer ${token}`, // Include the token
          },
        });                                                                                                                                                                                                                                                                                                       

        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.msg || `HTTP error! Status: ${res.status}`);
        }

        const data = await res.json();
        console.log('Fetched data:', data); // Log to inspect the structure

        // Filter products below ₦5,000 and format the data
        const formattedProducts = (Array.isArray(data) ? data : data.products || [])
          .filter(product => Number(product.price) < 5000) // Filter products below ₦5,000
          .map(product => ({
            id: product.product_id || product.id, // Handle different ID field names
            main_image: product.main_image, // Use full URL
            title: product.title,
            price: product.price,
            stock: product.stock,
          }));

        setProducts(formattedProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
        setError(error.message);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [router]);

  const scroll = (direction) => {
    const container = containerRef.current;
    if (container) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-white p-6 shadow-md rounded-md mt-8 mx-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Products Below ₦5,000</h2>

      {loading ? (
        <div className="text-center text-gray-500 py-10">Loading products...</div>
      ) : error ? (
        <div className="text-center text-red-500 py-10">{error}</div>
      ) : products.length === 0 ? (
        <div className="text-center text-gray-500 py-10">No products available below ₦5,000</div>
      ) : (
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
            {products.map((product) => (
            <Link href={`/product/${product.id}`} key={product.id}>    
              
              <div
                key={product.id}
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
                <h3 className="mt-2 text-sm text-slate-800 mb-2 font-semibold"> <span className=' text-red-900'>Quantity: {product.stock} </span></h3>
                <p className="text-teal-800 font-bold">₦{Number(product.price).toLocaleString('en-NG')}</p>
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

export default ProductsDiscount;