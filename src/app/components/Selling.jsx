'use client';
import { useEffect, useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const Selling = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://customer-behaviour-app.onrender.com/admin/get-products');
        const data = await res.json();
        console.log('Fetched data:', data); // Check what the structure looks like
    
        // Update this line based on the actual structure:
        setProducts(Array.isArray(data) ? data : data.products);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    
  // console.log(data)

    fetchProducts();
  }, []);


  const scroll = (direction) => {
    const container = containerRef.current;
    if (container) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-white p-6 shadow-md rounded-md mt-8 mx-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Best Selling Products</h2>

      {loading ? (
        <div className="text-center text-gray-500 py-10">Loading products...</div>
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

export default Selling;
