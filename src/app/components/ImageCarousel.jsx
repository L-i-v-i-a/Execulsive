"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const ImageCarousel = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0); // Start at the first image
  const autoplayTimeoutRef = useRef(null);

  // Function to handle automatic scrolling
  useEffect(() => {
    const handleNext = () => {
      const newIndex = (currentIndex + 1) % images.length; // Loop back to first image
      setCurrentIndex(newIndex);
    };

    const startAutoplay = () => {
      if (autoplayTimeoutRef.current) {
        clearTimeout(autoplayTimeoutRef.current);
      }
      autoplayTimeoutRef.current = setTimeout(handleNext,5000); // Autoplay every 7 seconds
    };

    // Start autoplay when component mounts
    startAutoplay();

    // Cleanup function to clear the timeout
    return () => {
      if (autoplayTimeoutRef.current) {
        clearTimeout(autoplayTimeoutRef.current);
      }
    };
  }, [currentIndex, images]);

  // Function to handle manual navigation to previous image
  const handlePrev = () => {
    const newIndex = (currentIndex - 1 + images.length) % images.length;
    setCurrentIndex(newIndex);
    clearTimeout(autoplayTimeoutRef.current); // Pause autoplay on manual navigation
  };

  // Function to handle manual navigation to next image
  const handleNext = () => {
    const newIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(newIndex);
    clearTimeout(autoplayTimeoutRef.current); // Pause autoplay on manual navigation
  };

  return (
    <div className="relative w-full max-w-screen-lg mx-auto overflow-hidden">
       <div
      className="flex w-full transition-transform duration-500 ease-in-out"
      style={{ transform: `translateX(-${currentIndex * 100}%)` }}
    >
      {images.map((image, index) => {
        const [imageLoaded, setImageLoaded] = useState(false); // Track image loading
        const [imageSrc, setImageSrc] = useState(image.src); // Manage Image src

        return (
          <div key={index} className="w-full flex-shrink-0 relative">
            <Link href={image.link} passHref>
              <div className="relative w-full h-72 lg:h-96">
                <Image
                  className={`cursor-pointer object-cover transition-all duration-500 ease-in-out ${
                    !imageLoaded ? 'blur-sm' : 'blur-0'
                  }`} // Apply blur when loading
                  src={imageSrc}
                  alt={image.alt || 'carousel image'}
                  fill
                  style={{ objectFit: 'cover' }}
                  priority={index === 0} // Prioritize the first image
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  onLoad={() => setImageLoaded(true)} // Remove blur once loaded
                  onError={() => setImageSrc(image.placeholder)}
                />
              </div>
            </Link>
          </div>
        );
      })}
    </div>

      <button
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-gray-800 text-white rounded-full p-2 z-10 hover:bg-white hover:text-black"
        onClick={handlePrev}
      >
        Prev
      </button>
      <button
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white text-black rounded-full p-2 z-10 hover:bg-gray-800 hover:text-white"
        onClick={handleNext}
      >
        Next
      </button>
    </div>
  );
};

export default ImageCarousel;
