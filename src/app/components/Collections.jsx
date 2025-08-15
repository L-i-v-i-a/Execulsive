"use client";

import React from 'react'
import Link from 'next/link'
import { FaArrowRight } from "react-icons/fa6";
import Image from 'next/image';
const Collections = () => {
  return (
    <>
              <div className='w-auto rounded-t ml-2.5 shadow-lg mr-2.5 mt-9 p-4 bg-gradient-to-br from-[#043e38] via-[#187f76] to-[#043e38] text-center text-white'>

<h2 className=' font-bold text-xl'>Shop By Categories</h2>
</div>

               <h2 className="flex items-center gap-3 lg:hidden text-sm ml-2 mt-2 lg:ml-4 text-teal-700">
  Scroll to view collections
  <FaArrowRight />
</h2>
<div
  className="ml-2 lg:mt-5 mr-2 lg:mr-8 mb-5 lg:ml-8 items-center lg:justify-center flex overflow-x-auto gap-7 lg:gap-12 cursor-pointer"
  style={{
    scrollbarWidth: 'none', // Firefox
    msOverflowStyle: 'none', // IE 10+
  }}
>
  <style jsx>{`
    div::-webkit-scrollbar {
      display: none; /* Chrome, Safari, Opera */
    }
  `}</style>

  <Link href="/womenFashion">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/womenfashion.jpg"
        alt="Women Fashion"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='mt-4 text-md text-center truncate'>Women Fashion</p>
  </div>
</Link>

<Link href="/menFashion">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/menfashion.jpg"
        alt="Men Fashion"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='text-center text-md mt-4'>Men Fashion</p>
  </div>
</Link>

<Link href="/electronics">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/audiowave.jpg"
        alt="Audio Wave Hub"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='text-center text-md mt-4'>Electronics</p>
  </div>
</Link>

<Link href="/laptops">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/laptops.jpg"
        alt="laptops"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='text-center text-md mt-4'>Laptops</p>
  </div>
</Link>

<Link href="/fastfood">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/fastfood.jpg"
        alt="Fast Food"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='text-center text-md mt-4'>Fast Food</p>
  </div>
</Link>
          
<Link href="/novels">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/inspirationalnovels.jpg"
        alt="Novels"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='text-center text-md mt-4'>Novels</p>
  </div>
</Link>

<Link href="/womenFitnessWears">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/womenfitnesswears.jpg"
        alt="Women Fitness Wears"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='text-center text-md mt-4'>Women Fitness</p>
  </div>
</Link>

     </div>
    {/* </div> */}
{/*  */}
        <div
  className="ml-2 mr-2 lg:mr-8 lg:ml-8 mb-14 lg:justify-center items-center flex overflow-x-auto gap-7 lg:gap-12 cursor-pointer"
  style={{
    scrollbarWidth: 'none', // Firefox
    msOverflowStyle: 'none', // IE 10+
  }}
>
  <style jsx>{`
    div::-webkit-scrollbar {
      display: none; /* Chrome, Safari, Opera */
    }
  `}</style>

     {/*second section  */}

     <Link href="/menFitnessWear">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/menfitnesswears.jpg"
        alt="Men Fitness Wears"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths

      />
    </div>
    <p className='text-center text-md mt-4'>Men Fitness</p>
  </div>
</Link>
        
<Link href="/fragrance">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/fragrancewears.jpg"
        alt="Fragrance"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='text-center text-md mt-4'>Fragrance</p>
  </div>
</Link>

<Link href="/womenGrooming">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/womensgrooming.jpg"
        alt="Women Grooming"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='text-center text-md mt-4'>Women Care</p>
  </div>
</Link>

<Link href="/menGrooming">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/mensgrooming.jpg"
        alt="Men Grooming"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='text-center text-md mt-4'>Men care</p>
  </div>
</Link>
          
<Link href="/food">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/food.jpg"
        alt="Food"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='text-center text-md mt-4'>Food & Fruits</p>
  </div>
</Link>

<Link href="/accessories">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/wristwatches.jpg"
        alt="accessories"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='text-center text-md mt-4'>Accessories</p>
  </div>
</Link>

<Link href="/successStories">
  <div className='cursor-pointer'>
    <div className='mt-6 w-32 h-32 rounded-full overflow-hidden relative'>
      <Image
        className='object-cover'
        src="/images/success.jpg"
        alt="Success Stories"
        fill       // Ensures the image fills the container
        style={{ objectFit: 'cover' }}   // Ensures the image covers the container without distortion
        priority={true} // Set to true if this image is crucial for initial load
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Define sizes for different viewport widths
      />
    </div>
    <p className='text-center text-md mt-4'>Success Stories</p>
  </div>
</Link>

           </div>

    </>

  )
}

export default Collections
