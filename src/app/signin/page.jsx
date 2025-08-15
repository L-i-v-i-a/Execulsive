'use client';
import { useForm } from 'react-hook-form';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const SignIn = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const router = useRouter();
  const [serverError, setServerError] = useState('');

  const onSubmit = async (data) => {
    try {
      const response = await fetch('https://customer-behaviour-app.onrender.com/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      }
  
      const result = await response.json();

      // Save username and token to localStorage
      localStorage.setItem('token', result.token);
      localStorage.setItem('username', result.username); 
      console.log('Login successful. Token:', result.token);
      
      router.push('/');
        
      // ✅ Show the token in console
      console.log('Login successful. Token:', result.token);
  
      // Redirect to homepage
      router.push('/');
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
          alt="Login"
          layout="fill"
          className="object-cover"
        />
      </div>

      {/* Form Section */}
      <div className="md:w-1/2 w-full flex items-center justify-center p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md">
          <h2 className="text-2xl font-semibold mb-6 text-center text-black">Login to Exclusive</h2>

          {serverError && (
            <p className="text-red-500 text-center mb-4">{serverError}</p>
          )}

          {/* Email Field */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              className="w-full border border-gray-300 text-black px-4 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#DB4444]"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Password</label>
            <input
              type="password"
              {...register('password', { required: 'Password is required' })}
              className="w-full border border-gray-300 text-black px-4 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#DB4444]"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Button and Link */}
          <div className="flex items-center justify-between mt-7 mb-4">
            <button
              type="submit"
              className="bg-[#DB4444] cursor-pointer text-white px-6 py-2 rounded-md hover:bg-[#c73333] transition"
            >
              Login
            </button>
            <Link href="/forgot-password" className="text-sm text-[#DB4444] hover:underline">
              Forgot password?
            </Link>
          </div>
          <Link href={"/signup"}><p className=' text-black text-center mt-7 hover:text-slate-500'>Don't have an account yet create one</p></Link>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
