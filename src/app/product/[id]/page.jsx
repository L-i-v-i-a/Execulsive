'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Plus, Minus, Star, StarOff } from 'lucide-react';
import HomeNavbar from '../../components/HomeNavbar';
import Footer from '../../components/Footer';

export default function ProductDetailPage({ params: paramsPromise }) {
  const params = React.use(paramsPromise);
  const { id } = params;

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewLoading, setReviewLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reviewError, setReviewError] = useState(null);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewSubmitError, setReviewSubmitError] = useState(null);
  const [reviewSuccess, setReviewSuccess] = useState(null);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [cartLoading, setCartLoading] = useState(false);
  const [cartError, setCartError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentImage, setCurrentImage] = useState('');

  // Base URL for images
  const BASE_URL = 'https://customer-behaviour-app.onrender.com/';

  // Utility to normalize image URLs
  const normalizeImageUrl = (path) =>
    path && !path.startsWith('http') ? `${BASE_URL}${path}` : path || '/placeholder-image.jpg';

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('https://customer-behaviour-app.onrender.com/admin/get-products', {
          signal: AbortSignal.timeout(10000), // 10-second timeout
        });
        if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
        const data = await res.json();
        const found = (Array.isArray(data.products) ? data.products : data).find(
          (p) => p._id === id || p.id === id
        );
        if (!found) throw new Error('Product not found');
        // Normalize main_image and sub_images
        const normalizedProduct = {
          ...found,
          main_image: normalizeImageUrl(found.main_image),
          sub_images: found.sub_images?.map(normalizeImageUrl) || [],
        };
        setProduct(normalizedProduct);
        setCurrentImage(normalizedProduct.main_image);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();

    (async () => {
      try {
        const res = await fetch(`https://customer-behaviour-app.onrender.com/reviews/${id}`, {
          signal: AbortSignal.timeout(10000), // 10-second timeout
        });
        if (!res.ok) throw new Error(`Failed to fetch reviews: ${res.status}`);
        const data = await res.json();
        console.log('Reviews data:', data); // Debug log
        setReviews(data.reviews || []);
      } catch (err) {
        console.error('Error loading reviews:', err);
        setReviewError('Failed to load reviews. Please try again later.');
      } finally {
        setReviewLoading(false);
      }
    })();
  }, [id]);

  useEffect(() => {
    const fetchLowStock = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const response = await fetch('https://customer-behaviour-app.onrender.com/notifications/low-stock', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          signal: AbortSignal.timeout(10000), // 10-second timeout
        });

        if (!response.ok) {
          const text = await response.text();
          console.error('Error fetching low stock data:', text);
          return;
        }

        const data = await response.json();
        const products = (data.products || []).map((p) => ({
          ...p,
          _id: p._id || p.product_id || p.id,
          main_image: normalizeImageUrl(p.main_image),
        }));

        setLowStockProducts(products);
      } catch (err) {
        console.error('Low stock fetch error:', err);
      }
    };

    fetchLowStock();
  }, []);

  useEffect(() => {
    if (!product?.category) return;

    (async () => {
      try {
        const res = await fetch(
          `https://customer-behaviour-app.onrender.com/admin/products/category/${product.category}`,
          {
            signal: AbortSignal.timeout(10000), // 10-second timeout
          }
        );
        if (!res.ok) throw new Error(`Failed to fetch related products: ${res.status}`);
        const data = await res.json();
        if (data.products) {
          const filtered = data.products
            .filter((p) => p.id !== id && p._id !== id)
            .map((p) => ({
              ...p,
              main_image: normalizeImageUrl(p.main_image),
            }));
          setRelatedProducts(filtered);
        }
      } catch (err) {
        console.error('Error fetching related products:', err);
      }
    })();
  }, [product?.category, id]);

  useEffect(() => {
    setIsFavorite(false);
  }, [id]);

  const handleAddToCart = async () => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Please log in to add to cart');
    try {
      setCartLoading(true);
      const res = await fetch('https://customer-behaviour-app.onrender.com/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ product_id: id, quantity }),
        signal: AbortSignal.timeout(10000), // 10-second timeout
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Cart error');
      alert('Added to cart');
      setQuantity(1);
    } catch (err) {
      setCartError(err.message);
      alert(err.message);
    } finally {
      setCartLoading(false);
    }
  };

  const handleToggleFavorite = async () => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Please log in to update favorites');
    const url = isFavorite
      ? 'https://customer-behaviour-app.onrender.com/favorites/remove'
      : 'https://customer-behaviour-app.onrender.com/favorites';
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ product_id: id }),
        signal: AbortSignal.timeout(10000), // 10-second timeout
      });
      if (!res.ok) throw new Error('Favorite error');
      setIsFavorite(!isFavorite);
      alert(isFavorite ? 'Removed from favorites' : 'Added to favorites');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleSubmitReview = async () => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Please log in to leave a review');
    if (!newComment.trim()) return setReviewSubmitError('Comment cannot be empty');
    try {
      setSubmittingReview(true);
      const res = await fetch('https://customer-behaviour-app.onrender.com/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ product_id: id, rating: newRating, comment: newComment }),
        signal: AbortSignal.timeout(10000), // 10-second timeout
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Review error');
      setReviewSuccess('Review submitted!');
      setNewComment('');
      setNewRating(5);
      setReviewSubmitError(null);
      const resReviews = await fetch(`https://customer-behaviour-app.onrender.com/reviews/${id}`, {
        signal: AbortSignal.timeout(10000), // 10-second timeout
      });
      const reviewsData = await resReviews.json();
      setReviews(reviewsData.reviews || []);
    } catch (err) {
      setReviewSubmitError(err.message);
      setReviewSuccess(null);
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (error) return <div className="text-center py-10 text-red-500">{error}</div>;
  if (!product) return null;

  return (
    <>
      <HomeNavbar />
      <div className="container mx-auto p-6 mt-20">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <Image
              src={product.main_image || '/placeholder.jpg'}
              alt={product.title}
              width={400}
              height={400}
              className="object-cover rounded-lg"
              priority
              onError={(e) => {
                e.target.src = '/placeholder.jpg'; // Fallback on error
              }}
            />
            <div className="flex gap-2 mt-4">
              {product.sub_images?.map((img, i) => (
                <Image
                  key={i}
                  src={img || '/placeholder.jpg'}
                  alt={`Sub image ${i + 1}`}
                  width={80}
                  height={80}
                  className="rounded-md"
                  onError={(e) => {
                    e.target.src = '/placeholder.jpg'; // Fallback on error
                  }}
                />
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
            <p className="text-teal-600 text-lg font-semibold">₦{Number(product.price).toLocaleString()}</p>
            <p className="text-sm text-gray-500 mb-4">Category: {product.category}</p>
            <p className="mb-4">{product.description}</p>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border rounded"
                  disabled={cartLoading}
                >
                  <Minus size={16} />
                </button>
                <span>{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 border rounded"
                  disabled={cartLoading}
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded"
                disabled={cartLoading}
              >
                <ShoppingCart size={20} /> {cartLoading ? 'Adding...' : 'Add to Cart'}
              </button>
              <button
                onClick={handleToggleFavorite}
                className="flex items-center gap-2 px-4 py-2 border rounded"
              >
                <Heart size={20} fill={isFavorite ? 'red' : 'none'} /> Favorite
              </button>
            </div>
            {cartError && <p className="text-red-500 mb-4">{cartError}</p>}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
          {reviewLoading ? (
            <p className="text-center">Loading reviews...</p>
          ) : reviewError ? (
            <p className="text-center text-red-500">{reviewError}</p>
          ) : reviews.length === 0 ? (
            <p className="text-center text-gray-500">No reviews yet.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>
                        {i < review.rating ? <Star size={16} fill="gold" /> : <StarOff size={16} />}
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    By {review.user_id?.username || 'Anonymous'} on{' '}
                    {new Date(review.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
          {/* Review Submission Form */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4">Leave a Review</h3>
            {reviewSuccess && <p className="text-green-500 mb-4">{reviewSuccess}</p>}
            {reviewSubmitError && <p className="text-red-500 mb-4">{reviewSubmitError}</p>}
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setNewRating(i + 1)}
                  className="focus:outline-none"
                >
                  {i < newRating ? <Star size={20} fill="gold" /> : <StarOff size={20} />}
                </button>
              ))}
            </div>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full p-2 border rounded mb-4"
              placeholder="Write your review..."
              rows={4}
            />
            <button
              onClick={handleSubmitReview}
              className="px-4 py-2 bg-teal-600 text-white rounded"
              disabled={submittingReview}
            >
              {submittingReview ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </div>

        {lowStockProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-bold mb-6 text-red-700">⚠️ Low Stock Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {lowStockProducts.map((item) => (
                <div
                  key={item._id}
                  className="border rounded-lg p-4 shadow hover:shadow-md transition"
                >
                  <Image
                    src={item.main_image}
                    alt={item.title}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded"
                    onError={(e) => {
                      e.target.src = '/placeholder.jpg'; // Fallback on error
                    }}
                  />
                  <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                  <p className="text-teal-700 font-bold">₦{Number(item.price).toLocaleString()}</p>
                  <p className="text-sm text-red-600">Stock left: {item.stock}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <div
                  key={item.id || item._id}
                  className="border rounded-md p-4 shadow-sm hover:shadow-md transition"
                >
                  <Link href={`/product/${item.id || item._id}`}>
                    <Image
                      src={item.main_image}
                      alt={item.title}
                      width={300}
                      height={200}
                      className="object-cover w-full h-48 rounded-md mb-3"
                      onError={(e) => {
                        e.target.src = '/placeholder.jpg'; // Fallback on error
                      }}
                    />
                  </Link>
                  <h3 className="text-lg font-semibold truncate">{item.title}</h3>
                  <p className="text-teal-700 font-bold">₦{Number(item.price).toLocaleString()}</p>
                  <p className="text-gray-600 text-sm">Stock: {item.stock}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}