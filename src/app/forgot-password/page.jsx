'use client';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const ForgotPassword = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const router = useRouter();

  const onSubmit = async (data) => {
    try {
      const payload = {
        email: data.email,
        new_password: data.new_password, // Use `new_password` key
      };

      const response = await fetch('https://customer-behaviour-app.onrender.com/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Forgot password request failed');
      }

      setSuccessMessage('Password reset instructions have been sent to your email.');
      setServerError('');
      setTimeout(() => {
        router.push('/signin');
      }, 3000);
    } catch (err) {
      setServerError(err.message);
      setSuccessMessage('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Image Section */}
      <div className="md:w-1/2 w-full h-64 md:h-auto relative">
        <Image
          src="/images/dl.beatsnoop 1.png"
          alt="Forgot Password"
          layout="fill"
          className="object-cover"
        />
      </div>

      {/* Form Section */}
      <div className="md:w-1/2 w-full flex items-center justify-center p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md">
          <h2 className="text-2xl font-semibold mb-6 text-center text-black">Reset Your Password</h2>

          {serverError && (
            <p className="text-red-500 text-center mb-4">{serverError}</p>
          )}
          {successMessage && (
            <p className="text-green-500 text-center mb-4">{successMessage}</p>
          )}

          {/* Email Field */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: 'Enter a valid email address',
                },
              })}
              className="w-full border border-gray-300 text-black px-4 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#DB4444]"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* New Password Field */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">New Password</label>
            <input
              type="password"
              {...register('new_password', { required: 'New password is required' })}
              className="w-full border border-gray-300 text-black px-4 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#DB4444]"
            />
            {errors.new_password && (
              <p className="text-red-500 text-sm mt-1">{errors.new_password.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#DB4444] text-white px-6 py-2 rounded-md hover:bg-[#c73333] transition mt-4"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
