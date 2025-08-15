'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CreditCard, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';

/**
 * A custom validation function for the payment form.
 * It checks each field and returns an object of errors.
 */
const validatePayment = (data) => {
  const errors = {};

  // Card Number validation
  if (!data.card_number || data.card_number.length !== 16 || !/^\d{16}$/.test(data.card_number)) {
    errors.card_number = "Card number must be a 16-digit number";
  }

  // Expiry Date validation (MM/YY)
  if (!data.expiry || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(data.expiry)) {
    errors.expiry = "Invalid expiry date (MM/YY)";
  } else {
    const [month, year] = data.expiry.split('/').map(Number);
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;
    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      errors.expiry = "Card has expired";
    }
  }

  // CVV validation
  if (!data.cvv || !/^\d{3,4}$/.test(data.cvv)) {
    errors.cvv = "CVV must be 3 or 4 digits";
  }

  // Name on Card validation
  if (!data.name_on_card || data.name_on_card.trim().length < 3) {
    errors.name_on_card = "Name is required";
  }

  return errors;
};

/**
 * A Next.js client component for a payment page.
 * This component handles user input for credit card details,
 * makes a POST request to a backend API to simulate payment,
 * and manages the UI state (loading, success, error).
 */
const PaymentPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const order_id = searchParams.get('order_id');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Form handling with react-hook-form and a custom validation function
  const { register, handleSubmit, formState: { errors } } = useForm({
    validate: validatePayment, // Use the custom validation function
  });

  // Effect to set the order_id from the URL on component mount
  useEffect(() => {
    // If order_id is missing from the URL, show an error.
    if (!order_id) {
      setError("Order ID is missing. Please navigate from the checkout page.");
    }
  }, [order_id]);

  /**
   * Handles the payment form submission.
   * Sends card details and the JWT token to the backend for processing.
   */
  const onSubmit = async (data) => {
    // Check if order_id is available before proceeding
    if (!order_id) {
      setError("Cannot process payment: Order ID is missing.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error("You must be logged in to make a payment.");
      }

      // API call to the backend payment endpoint using the order_id from the URL
      const res = await fetch(`https://customer-behaviour-app.onrender.com/payment/pay/${order_id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      const responseData = await res.json();

      if (!res.ok) {
        throw new Error(responseData.msg || 'Payment failed due to an unknown error.');
      }

      // On successful payment
      setSuccess(responseData);
      setLoading(false);
      navigate('/orders');

    } catch (err) {
      console.error('Payment Error:', err);
      setError(err.message);
      setLoading(false);
    }
  };

  // Render different UI based on the component's state
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-2xl p-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <CreditCard className="text-teal-500" size={48} />
          <h1 className="text-4xl font-extrabold text-gray-800">Payment</h1>
        </div>

        {/* Display success message */}
        {success && (
          <div className="text-center p-6 bg-green-100 border border-green-300 rounded-lg shadow-inner mb-6">
            <CheckCircle2 className="text-green-500 mx-auto mb-4" size={48} />
            <h2 className="text-2xl font-semibold text-green-700">Payment Successful!</h2>
            <p className="mt-2 text-gray-700">Order ID: <span className="font-mono font-bold">{success.order_id}</span></p>
            <p className="mt-1 text-gray-700">Amount Paid: <span className="font-bold">₦{Number(success.total_paid).toLocaleString('en-NG')}</span></p>
            <button
              onClick={() => router.push('/orders')}
              className="mt-6 w-full md:w-auto px-8 py-3 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 transition duration-300 transform hover:scale-105"
            >
              Go to Orders
            </button>
          </div>
        )}

        {/* Display error message */}
        {error && (
          <div className="text-center p-6 bg-red-100 border border-red-300 rounded-lg shadow-inner mb-6">
            <XCircle className="text-red-500 mx-auto mb-4" size={48} />
            <h2 className="text-2xl font-semibold text-red-700">Payment Failed</h2>
            <p className="mt-2 text-gray-700">{error}</p>
          </div>
        )}

        {/* Payment form */}
        {!success && !loading && (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="relative">
              <label htmlFor="card_number" className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
              <input
                id="card_number"
                type="text"
                {...register("card_number")}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition duration-200"
                placeholder="0000 0000 0000 0000"
              />
              {errors.card_number && <p className="mt-1 text-xs text-red-500">{errors.card_number.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <label htmlFor="expiry" className="block text-sm font-medium text-gray-700 mb-1">Expiry (MM/YY)</label>
                <input
                  id="expiry"
                  type="text"
                  {...register("expiry")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition duration-200"
                  placeholder="12/25"
                />
                {errors.expiry && <p className="mt-1 text-xs text-red-500">{errors.expiry.message}</p>}
              </div>

              <div className="relative">
                <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                <input
                  id="cvv"
                  type="text"
                  {...register("cvv")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition duration-200"
                  placeholder="123"
                />
                {errors.cvv && <p className="mt-1 text-xs text-red-500">{errors.cvv.message}</p>}
              </div>
            </div>

            <div className="relative">
              <label htmlFor="name_on_card" className="block text-sm font-medium text-gray-700 mb-1">Name on Card</label>
              <input
                id="name_on_card"
                type="text"
                {...register("name_on_card")}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition duration-200"
                placeholder="John Doe"
              />
              {errors.name_on_card && <p className="mt-1 text-xs text-red-500">{errors.name_on_card.message}</p>}
            </div>

            <button
              type="submit"
              className="w-full px-4 py-4 bg-teal-500 text-white font-bold rounded-lg shadow-lg hover:bg-teal-600 focus:ring-4 focus:ring-teal-300 transition duration-300"
              disabled={loading}
            >
              Pay Now
            </button>
          </form>
        )}

        {/* Loading spinner */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-10">
            <Loader2 className="animate-spin text-teal-500" size={48} />
            <p className="mt-4 text-gray-600 font-semibold">Processing payment...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
