'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
      fetchCartItems(token);
    } else {
      setCartItems([]);
      setCartCount(0);
      setLoading(false);
      setError('Please log in to view your cart');
    }
  }, []);

const fetchCartItems = async (token) => {
  setLoading(true);
  try {
    const response = await fetch('https://customer-behaviour-app.onrender.com/cart/items', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error(
        response.status === 404
          ? 'Cart items endpoint not found. Please contact support.'
          : response.status === 401
          ? 'Invalid or expired token. Please log in again.'
          : 'Failed to fetch cart items'
      );
    }
    const data = await response.json();
    setCartItems(data.cart_items || []);
    updateCartCount(data.cart_items || []);
    setError(null);
  } catch (err) {
    console.error('Fetch cart items error:', err.message);
    setError(err.message || 'Failed to fetch cart items');
    setCartItems([]);
    setCartCount(0);
  } finally {
    setLoading(false);
  }
};

  const updateCartCount = (items) => {
    const totalCount = items.reduce((count, item) => count + item.quantity, 0);
    setCartCount(totalCount);
  };

const addToCart = async (productId, quantity) => {
  setLoading(true);
  try {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) {
      throw new Error('Please log in to add items to cart');
    }
    if (!productId || typeof productId !== 'string') {
      throw new Error('Invalid product ID');
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error('Invalid quantity');
    }
    const payload = { product_id: productId, quantity };
    console.log('Add to cart payload:', payload);
    const response = await fetch('https://customer-behaviour-app.onrender.com/cart/add', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error('Add to cart response:', response.status, data);
      if (response.status === 400 && data.msg === 'Product already in cart') {
        console.log('Product already in cart, updating quantity');
        // Get current quantity from cartItems
        const currentItem = cartItems.find((item) => item.product_id === productId);
        const newQuantity = currentItem ? currentItem.quantity + quantity : quantity;
        const editResult = await editCartItem(productId, newQuantity);
        if (editResult.success) {
          return { success: true };
        }
        throw new Error('Failed to update cart quantity');
      }
      throw new Error(
        response.status === 400
          ? `Invalid request: ${data.msg || 'Check product ID or quantity'}`
          : response.status === 401
          ? 'Invalid or expired token. Please log in again.'
          : `Failed to add to cart: ${response.statusText}`
      );
    }
    // Update local state
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.product_id === productId);
      if (existingItem) {
        return prev.map((item) =>
          item.product_id === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product_id: productId, quantity }];
    });
    setCartCount((prev) => prev + quantity);
    if (data.cart_items) {
      setCartItems(data.cart_items);
      updateCartCount(data.cart_items);
    }
    return { success: true };
  } catch (err) {
    console.error('Add to cart error:', err.message);
    setError(err.message);
    return { success: false, error: err.message };
  } finally {
    setLoading(false);
  }
};

const editCartItem = async (productId, newQuantity) => {
  setLoading(true);
  try {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) {
      throw new Error('Please log in to edit cart');
    }
    const payload = { product_id: productId, quantity: newQuantity };
    console.log('Edit cart payload:', payload);
    const response = await fetch('https://customer-behaviour-app.onrender.com/cart/edit', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    console.log('Edit cart response:', response.status, data);
    if (!response.ok) {
      throw new Error(
        response.status === 405
          ? 'Method not allowed for cart edit. Please contact support.'
          : response.status === 401
          ? 'Invalid or expired token. Please log in again.'
          : `Failed to update cart: ${data.msg || response.statusText}`
      );
    }
    // Update local state
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.product_id === productId);
      if (existingItem) {
        return prev.map((item) =>
          item.product_id === productId ? { ...item, quantity: newQuantity } : item
        );
      }
      return prev;
    });
    setCartCount((prev) => {
      const existingItem = cartItems.find((item) => item.product_id === productId);
      const diff = existingItem ? newQuantity - existingItem.quantity : newQuantity;
      return Math.max(0, prev + diff);
    });
    if (data.cart_items) {
      setCartItems(data.cart_items);
      updateCartCount(data.cart_items);
    }
    return { success: true };
  } catch (err) {
    console.error('Edit cart item error:', err.message);
    return { success: false, error: err.message };
  } finally {
    setLoading(false);
  }
};

const deleteCartItem = async (productId) => {
  setLoading(true);
  try {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) {
      throw new Error('Please log in to remove items from cart');
    }
    const response = await fetch('https://customer-behaviour-app.onrender.com/cart/delete', {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ product_id: productId }),
    });
    const data = await response.json().catch(() => ({}));
    console.log('Remove cart response:', response.status, data);
    if (!response.ok) {
      throw new Error(
        response.status === 405
          ? 'Method not allowed for cart remove. Please contact support.'
          : response.status === 401
          ? 'Invalid or expired token. Please log in again.'
          : `Failed to remove item: ${data.msg || response.statusText}`
      );
    }
    // Update local state
    setCartItems((prev) => prev.filter((item) => item.product_id !== productId));
    setCartCount((prev) => {
      const existingItem = cartItems.find((item) => item.product_id === productId);
      return Math.max(0, prev - (existingItem?.quantity || 0));
    });
    if (data.cart_items) {
      setCartItems(data.cart_items);
      updateCartCount(data.cart_items);
    }
    return { success: true };
  } catch (err) {
    console.error('Remove cart item error:', err.message);
    return { success: false, error: err.message };
  } finally {
    setLoading(false);
  }
};

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        loading,
        error,
        addToCart,
        editCartItem,
        deleteCartItem,
        fetchCartItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};