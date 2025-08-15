'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const SignUp = () => {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [serverError, setServerError] = useState('');

  const onSubmit = async (data) => {
    try {
      const response = await fetch('https://customer-behaviour-app.onrender.com/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Signup failed');
      }

      router.push('/signin');
    } catch (err) {
      setServerError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Image Section */}
      <div className="md:w-1/2 w-full h-64 md:h-auto relative">
        <Image
          src="/images/dl.beatsnoop 1.png"
          alt="Sign Up"
          layout="fill"
          className="object-cover"
        />
      </div>

      {/* Form Section */}
      <div className="md:w-1/2 w-full flex items-center justify-center p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md">
          <h2 className="text-2xl font-semibold mb-6 text-black text-center">Create an account</h2>

          {serverError && (
            <p className="text-red-500 text-center mb-4">{serverError}</p>
          )}

          {/* Name */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Name</label>
            <input
              type="text"
              {...register('name', { required: 'Name is required' })}
              className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#DB4444]"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Username */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Username</label>
            <input
              type="text"
              {...register('username', { required: 'Username is required' })}
              className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#DB4444]"
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#DB4444]"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Password</label>
            <input
              type="password"
              {...register('password', { required: 'Password is required' })}
              className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#DB4444]"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-red-600 text-white px-6 py-2 rounded-md hover:bg-[#DB4444] transition mb-4"
          >
            Create Account
          </button>

          {/* Login Link */}
          <p className="text-sm text-gray-600 text-center">
            Already have an account?{' '}
            <Link href="/signin" className="text-[#DB4444] hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
