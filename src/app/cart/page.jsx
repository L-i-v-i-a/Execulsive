'use client';

import { useCart } from '../context/CartContext';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import HomeNavbar from '../components/HomeNavbar';
import Footer from '../components/Footer';
import ClipLoader from 'react-spinners/ClipLoader';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { cartItems, editCartItem, deleteCartItem, loading, error } = useCart();
  const [products, setProducts] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const router = useRouter();

 useEffect(() => {
 const fetchProductDetails = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    console.error('No token found. User might not be logged in.');
    return;
  }

  try {
    const response = await fetch('https://customer-behaviour-app.onrender.com/cart/items', {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) throw new Error('Failed to fetch products');

    const data = await response.json();
    console.log('Fetched data:', data); // Debug line
    const allProducts = data.products || [];

    const updatedItems = cartItems.map((item) => {
      const product = allProducts.find(
        (p) => p.id === item.product_id || p._id === item.product_id
      );

      console.log('Item match:', { item, product }); // Debug line

      const formattedImage = product?.main_image
        ? `https://customer-behaviour-app.onrender.com/${product.main_image.replace(/^\/+/, '')}`
        : '/images/placeholder.jpg';

      return {
        ...item,
        title: product?.title || item.name || 'Unknown Product',
        main_image: formattedImage,
        description: product?.description || 'No description available',
        features: product?.features || [],
        price: parseFloat(product?.price || item.price || '0'),
        discount_eligible: item.discount_eligible || false,
      };
    });

    setProducts(updatedItems);

    if (updatedItems.length > 0) {
      fetchRecommendedProducts(updatedItems);
    }
  } catch (err) {
    console.error('Failed to fetch product details:', err);

    const fallbackItems = cartItems.map((item) => {
      const formattedImage = item.main_image
        ? `https://customer-behaviour-app.onrender.com/${item.main_image.replace(/^\/+/, '')}`
        : '/images/placeholder.jpg';

      return {
        ...item,
        title: item.name || 'Unknown Product',
        main_image: formattedImage,
        description: item.description || 'No description available',
        price: parseFloat(item.price || '0'),
        discount_eligible: item.discount_eligible || false,
      };
    });

    setProducts(fallbackItems);
  }
};


  const fetchRecommendedProducts = async (items) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('No token found for recommendations.');
        return;
      }

      const recommendationPromises = items.map(async (item) => {
        const response = await fetch(
          `https://customer-behaviour-app.onrender.com/recommendations/${encodeURIComponent(item.title)}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (!response.ok) throw new Error(`Failed to fetch recommendations for ${item.title}`);
        const data = await response.json();
        return data.recommended_products.map((p) => ({
          ...p,
          main_image: p.main_image
            ? `https://customer-behaviour-app.onrender.com/${p.main_image.replace(/^\/+/, '')}`
            : '/images/placeholder.jpg',
        }));
      });

      const recommendations = await Promise.all(recommendationPromises);

      const uniqueRecommendations = [];
      const seenProductIds = new Set();

      recommendations.flat().forEach((product) => {
        if (!seenProductIds.has(product.product_id)) {
          seenProductIds.add(product.product_id);
          uniqueRecommendations.push(product);
        }
      });

      setRecommended(uniqueRecommendations);
    } catch (error) {
      console.error('Recommendation error:', error);
    }
  };

  if (cartItems.length > 0) {
    fetchProductDetails();
  } else {
    setProducts([]);
  }
}, [cartItems]);

  const handleQuantityChange = async (productId, change) => {
    const item = products.find((item) => item.product_id === productId);
    if (!item) return;
    const newQuantity = Math.max(1, item.quantity + change);
    const result = await editCartItem(productId, newQuantity);
    if (!result.success) {
      alert(result.error || 'Failed to update quantity');
    }
  };

  const handleRemoveItem = async (productId) => {
    const result = await deleteCartItem(productId);
    if (!result.success) {
      alert(result.error || 'Failed to remove item');
    }
  };

  const calculateItemTotal = (item) =>
    (item.price * item.quantity).toLocaleString('en-NG', { minimumFractionDigits: 2 });

  const calculateCartTotal = () =>
    products
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toLocaleString('en-NG', { minimumFractionDigits: 2 });

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <ClipLoader color="#000000" size={50} aria-label="Loading Spinner" />
      </div>
    );
  }

  if (error) return <div className="text-center py-10 text-red-500">{error}</div>;

  if (products.length === 0)
    return (
      <>
        <HomeNavbar />
        <div className="text-center py-10 text-black">Your cart is empty.</div>
        <Footer />
      </>
    );

  return (
    <>
      <HomeNavbar />
      <div className="w-full mt-25 max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-black">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6">Your Cart</h1>

        {/* Mobile Layout */}
        <div className="block sm:hidden space-y-4">
          {products.map((item) => (
            <div key={item.product_id} className="border rounded-lg p-4 bg-white shadow-sm flex flex-col gap-4">
              <Link href={`/product/${item.product_id}`} className="flex items-center gap-4">
                <Image src={item.main_image} alt={item.title} width={80} height={80} className="object-cover rounded-md" />
                <span className="font-medium text-lg">{item.title}</span>
              </Link>
              {item.discount_eligible && (
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded w-fit">Discount Eligible</span>
              )}
              <p className="text-sm">{item.description}</p>
              <div className="flex justify-between">
                <span className="font-semibold text-sm">Price:</span>
                <span>₦{item.price.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold">Quantity:</span>
                <div className="flex items-center">
                  <button onClick={() => handleQuantityChange(item.product_id, -1)} className="px-3 py-1 bg-gray-200 rounded-l hover:bg-gray-300 text-lg" disabled={item.quantity <= 1}>-</button>
                  <span className="px-4">{item.quantity}</span>
                  <button onClick={() => handleQuantityChange(item.product_id, 1)} className="px-3 py-1 bg-gray-200 rounded-r hover:bg-gray-300 text-lg">+</button>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-sm">Total:</span>
                <span>₦{calculateItemTotal(item)}</span>
              </div>
              <button onClick={() => handleRemoveItem(item.product_id)} className="text-red-700 hover:underline text-sm self-start">
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Desktop Layout */}
        <div className="hidden sm:block overflow-x-auto mt-6">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 text-left">Product</th>
                <th className="p-3 text-left">Description</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Quantity</th>
                <th className="p-3 text-left">Total</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((item) => (
                <tr key={item.product_id} className="border-b">
                  <td className="p-3">
                    <Link href={`/product/${item.product_id}`}>
                      <div className="flex items-center gap-4">
                        <Image src={item.main_image} alt={item.title} width={80} height={80} className="object-cover rounded-md" />
                        <div>
                          <p className="font-medium">{item.title}</p>
                          {item.discount_eligible && (
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Discount Eligible</span>
                          )}
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td className="p-3 text-sm">{item.description}</td>
                  <td className="p-3 text-sm">₦{item.price.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</td>
                  <td className="p-3">
                    <div className="flex items-center">
                      <button onClick={() => handleQuantityChange(item.product_id, -1)} className="px-3 py-1 bg-gray-200 rounded-l hover:bg-gray-300 text-lg" disabled={item.quantity <= 1}>-</button>
                      <span className="px-4">{item.quantity}</span>
                      <button onClick={() => handleQuantityChange(item.product_id, 1)} className="px-3 py-1 bg-gray-200 rounded-r hover:bg-gray-300 text-lg">+</button>
                    </div>
                  </td>
                  <td className="p-3 text-sm">₦{calculateItemTotal(item)}</td>
                  <td className="p-3">
                    <button onClick={() => handleRemoveItem(item.product_id)} className="text-red-700 hover:underline text-sm">
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-right">
          <button
            className="cursor-pointer p-3 rounded-lg bg-black text-white text-lg"
            onClick={() => router.push('/checkout')}
          >
            Proceed to Checkout – ₦{calculateCartTotal()}
          </button>
        </div>

        {/* Recommended Products Section */}
        {recommended.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold mb-4">You may also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {recommended.map((product) => (
                <Link key={product.product_id} href={`/product/${product.product_id}`} className="block border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <Image src={product.main_image} alt={product.title} width={300} height={200} className="w-full h-48 object-cover rounded" />
                  <div className="mt-2">
                    <p className="font-medium">{product.title}</p>
                    <p className="text-sm text-gray-600 truncate">{product.description}</p>
                    <p className="mt-1 text-black font-semibold">₦{parseFloat(product.price).toLocaleString('en-NG', { minimumFractionDigits: 2 })}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}