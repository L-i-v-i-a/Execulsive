"use client";

// Hero.jsx
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
// import VideoCarousel from './VideoCarousel'; // Import VideoCarousel from its separate file
import { IoFastFoodOutline } from "react-icons/io5";
import { LuStore } from "react-icons/lu";
import { GiClothes } from "react-icons/gi";
import { MdOutlineSportsMartialArts } from "react-icons/md";
import { IoBookOutline } from "react-icons/io5";
import { IoBagHandleOutline } from "react-icons/io5";
import { CiHeadphones } from "react-icons/ci";
import { MdFace2 } from "react-icons/md";
import { GiOnTarget } from "react-icons/gi";
import { IoCallOutline } from "react-icons/io5";
import { IoEyeOutline } from "react-icons/io5";
import { BiPurchaseTagAlt } from "react-icons/bi";
import { IoFlashOutline } from "react-icons/io5";
import { TbShoe } from "react-icons/tb";
import { RiShoppingBasketLine } from "react-icons/ri";
import { MdOutlineRamenDining } from "react-icons/md"; // or any other valid icon
import { GiFragrance } from "react-icons/gi";
import ImageCarousel from '../components/ImageCarousel';

// const videos = [
//   { src: "/videos/foodvideo.mp4", link: "/food-page" },
//   { src: "/videos/booksvideo.mp4", link: "/books-page" },
//   { src: "/videos/fashionvideo.mp4", link: "/fashion-page" },
//   { src: "/videos/techvideo.mp4", link: "/mini-tech-page" },
//   { src: "/videos/fragrancevideo.mp4", link: "/fragrance-page" },
//   { src: "/videos/beautyvideo.mp4", link: "/beautyAndWellness" },
//   { src: "/videos/skincare.mp4", link: "/personalHygiene" },
//   { src: "/videos/schooldealvideo.mp4", link: "/school-deals-page" },
// ];

const images = [
  { src: "/images/Frame 560.png", placeholder: "/images/Frame 560.png", link: "/" },
  { src: "/images/Frame 560.png", placeholder: "/images/Frame 560.png", link: "/" },
  { src: "/images/Frame 560.png", placeholder: "/images/Frame 560.png", link: "/" },
  { src: "/images/Frame 560.png",placeholder: "/images/Frame 560.png", link: "/" },
  { src: "/images/Frame 560.png", placeholder: "/images/Frame 560.png", link: "/" },
  { src: "/images/Frame 560.png", placeholder: "/images/Frame 560.png", link: "/" },
  { src: "/images/Frame 560.png", placeholder: "/images/Frame 560.png", link: "/" },
  { src: "/images/Frame 560.png", placeholder: "/images/Frame 560.png", link: "/" },
  { src: "/images/Frame 560.png", placeholder: "/images/Frame 560.png", link: "/" },
  // add more images as needed
];

const Hero = () => {
  const [showDialog, setShowDialog] = useState(false);

  useEffect(() => {
    if (showDialog) {
      document.body.style.overflow = 'hidden'; // Prevent scrolling
    } else {
      document.body.style.overflow = 'auto'; // Restore scrolling
    }

    // Cleanup when the modal is closed
    return () => {
      document.body.style.overflow = 'auto'; // Restore scrolling on unmount
    };
  }, [showDialog]);

  function showInfo() {
    setShowDialog(true);
  }

  function closeDialog() {
    setShowDialog(false);
  }

  return (
    <div className="gap-1 md:gap-3 mr-2 ml-2 mt-28 space-y-6 sm:mt-28 sm:space-y-0 sm:flex sm:pr- sm:pl- text-md">
      {/* Left Panel */}
      <div className="hidden md:block pl-2 pr-5 md:w-96 bg-white text-black shadow-md rounded-sm">
        <p className="font-bold mb-2 mt-4">Categories</p>
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-2"> */}
          <Link href="/food-page" passHref>
            <div className="cursor-pointer pr-0 flex items-center gap-2 text-md mb-4 hover:text-teal-600">
              <IoFastFoodOutline className='hidden lg:block' size={20} /> Food and Beverages
            </div>
          </Link>
          <Link href="/food-page" passHref>
            <div className="cursor-pointer pr-0 flex items-center gap-2 text-md mb-4 hover:text-teal-600">
              <IoFastFoodOutline className='hidden lg:block' size={20} /> Food and Beverages
            </div>
          </Link>
          <Link href="/jogoz-official-store" passHref>
            <div className="cursor-pointer flex items-center gap-2 text-md mb-4 hover:text-teal-600">
              <LuStore className='hidden lg:block' size={20} /> Official Jogoz Store
            </div>
          </Link>

          <Link href="/jogoz-official-store" passHref>
            <div className="cursor-pointer flex items-center gap-2 text-md mb-4 hover:text-teal-600">
              <LuStore className='hidden lg:block' size={20} /> Official Jogoz Store
            </div>
          </Link>

          <Link href="/jogoz-official-store" passHref>
            <div className="cursor-pointer flex items-center gap-2 text-md mb-4 hover:text-teal-600">
              <LuStore className='hidden lg:block' size={20} /> Official Jogoz Store
            </div>
          </Link>

          <Link href="/jogoz-official-store" passHref>
            <div className="cursor-pointer flex items-center gap-2 text-md mb-4 hover:text-teal-600">
              <LuStore className='hidden lg:block' size={20} /> Official Jogoz Store
            </div>
          </Link>

          <Link href="/jogoz-official-store" passHref>
            <div className="cursor-pointer flex items-center gap-2 text-md mb-4 hover:text-teal-600">
              <LuStore className='hidden lg:block' size={20} /> Official Jogoz Store
            </div>
          </Link>

          <Link href="/jogoz-official-store" passHref>
            <div className="cursor-pointer flex items-center gap-2 text-md mb-4 hover:text-teal-600">
              <LuStore className='hidden lg:block' size={20} /> Official Jogoz Store
            </div>
          </Link>
          
          
         
          {/* Add more category links here */}
        {/* </div> */}
      </div>

      {/* Center Panel */}
      {/* <div className="cursor-pointer">
        <VideoCarousel videos={videos} />
      </div> */}

<div className="cursor-pointer w-full h-full">
    <ImageCarousel images={images} />
</div>

      {/* Right Panel */}
      {/* <div className="hidden md:block sm:mt-1 md:w-96 p-5 bg-white text-black shadow-md rounded-sm">
        <Link href="/top-choice-page" passHref>
          <div className="cursor-pointer flex items-center gap-2 text-sm hover:text-teal-600 mb-3">
            <GiOnTarget className='hidden lg:block' size={20} /> Top Choice
          </div>
        </Link>
        <Link href="/rawfoodSupermarket" passHref>
          <div className="cursor-pointer pt-3 flex items-center gap-2 text-sm hover:text-teal-600 mb-3">
            <MdOutlineRamenDining className='hidden lg:block' size={20} /> Raw food Supermarket
          </div>
        </Link>
        <Link href="/recently-viewed-page" passHref>
          <div className="cursor-pointer pt-3 flex items-center gap-2 text-sm hover:text-teal-600 mb-3">
            <IoEyeOutline className='hidden lg:block' size={20} /> Recently Viewed
          </div>
        </Link>
        <Link href="/fragrance-page" passHref>
          <div className="cursor-pointer pt-3 flex items-center gap-2 text-sm hover:text-teal-600 mb-3">
            <GiFragrance className='hidden lg:block' size={20} /> Fragrance
          </div>
        </Link>
        <Link href="/flash-sales-page" passHref>
          <div className="cursor-pointer pt-3 flex items-center gap-2 text-sm hover:text-teal-600 mb-3">
            <IoFlashOutline className='hidden lg:block' size={20} /> Flash Sales
          </div>
        </Link>
        <Link href="/latest-shoes-page" passHref>
          <div className="cursor-pointer pt-3 flex items-center gap-2 text-sm hover:text-teal-600 mb-3">
            <TbShoe className='hidden lg:block' size={20} /> Latest Shoes
          </div>
        </Link>
        <div className="cursor-pointer pt-3 flex items-center gap-2 text-sm hover:text-teal-600 mb-3" onClick={showInfo}>
          <RiShoppingBasketLine className='hidden lg:block' size={20} /> Sell on Zempaa
        </div>

        {showDialog && (
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="fixed inset-0 bg-black opacity-50"></div>
            <div className="bg-white rounded-lg p-8 z-50">
              <p className="text-center">This feature is Coming soon!</p>
              <button className="mt-4 w-full bg-teal-700 hover:bg-teal-600 text-white py-2 px-4 rounded" onClick={closeDialog}>Close</button>
            </div>
          </div>
        )}
      </div> */}

      <div className="md:hidden mt-4"></div>
    </div>
  );
};

export default Hero;
