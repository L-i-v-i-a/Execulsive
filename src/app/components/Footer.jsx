"use client";

import React from 'react';
import Link from "next/link";
import { useState,useEffect } from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaWhatsapp, FaYoutube, FaArrowUp, FaLinkedin, FaTiktok } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
    const [showDialog, setShowDialog] = useState(false);
    const [showScrollTopButton, setShowScrollTopButton] = useState(false);
    const [showInformation, setShowInformation] = useState(false);

    useEffect(() => {
      if (showInformation || showDialog) {
        document.body.style.overflow = 'hidden'; // Prevent scrolling
      } else {
        document.body.style.overflow = 'auto'; // Restore scrolling
      }
    
      // Cleanup when the modal is closed
      return () => {
        document.body.style.overflow = 'auto'; // Restore scrolling on unmount
      };
    }, [showInformation || showDialog]);
    

    function displayInfo(){
      setShowInformation(true);
    }

    function removeInfo(){
      setShowInformation(false);
    }

  function showInfo(){
    setShowDialog(true);
  }

  function closeDialog(){
    setShowDialog(false);
  }

  const handleScroll = () => {
    if (window.scrollY > 300) {
      setShowScrollTopButton(true);
    } else {
      setShowScrollTopButton(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="flex flex-col ">
      <div className="">
        {/* Your page content goes here */}
      </div>
      <footer className='bottom-0 left-0 w-full bg-black p-2 mt-5'>
        <div className='flex flex-wrap justify-between'>
          
          <div className='block mt-3 mr-4 ml-4 w-full sm:w-auto'>
           <Link className=' cursor-pointer' href="/"> 
           {/* <img src="/images/zempaalogo.png" alt="Logo" className="h-5" /> */}
      <h1 className='font-bold text-white lg:text-2xl'>Exclusive</h1>
           
           </Link>
          
            <div className='pt-4 cursor-pointer text-white'>
              <Link href="/aboutUs"><h2 className='pt-1 mb-3 text-sm hover:underline leading-9'>About Us</h2></Link>
              <Link href="/contactUs"><h2 className='pt-1 mb-3 text-sm hover:underline leading-9'>Contact Us</h2></Link>
              <Link href="/whyChooseZempaa"><h2 className='pt-1 mb-3 text-sm hover:underline leading-9'>Why Choose Zempaa</h2></Link>
              <Link href="/termsAndConditions"><h2 className='pt-1 mb-3 text-sm hover:underline leading-9'>Terms and Conditions</h2></Link>
              <Link href="/privacyPolicy"><h2 className='pt-1 mb-3 text-sm hover:underline leading-9'>Privacy Policy</h2></Link>
              {/* <Link href="/blog"><h2 className='pt-1 mb-3 text-sm hover:underline leading-9'>Blog</h2></Link> */}
              <Link href="/latestNewsOnZempaa"><h2 className='pt-1 mb-3 text-sm hover:underline leading-9'>Latest news on zempaa</h2></Link>
              <Link href="/sitemap"><h2 className='pt-1 mb-3 text-sm hover:underline leading-9'>Zempaa SiteMap</h2></Link>

            </div>
          </div>

          <div className='block mt-3 mr-4 ml-4 w-full sm:w-auto text-white'>
            <h1 className='text-lg'>Customer Service</h1>    
            <div className='pt-4 cursor-pointer'>
              <Link href="/return-policy"><h2 className='pt-1 mb-3 text-sm hover:underline leading-9'>Return Policy</h2></Link>
              <Link href="/faq"><h2 className='pt-1 mb-3 text-sm hover:underline leading-9'>FAQ</h2></Link>
              <Link href="/zempaa-press&resources-page"><h2 className='pt-1 mb-3 text-sm hover:underline leading-8'>Press & History</h2></Link>
              <Link href="/zempaa-press&resources-page#common-questions"><h2 className='pt-1 mb-3 text-sm hover:underline leading-8'>Common Questions</h2></Link>
              <Link href="/origin_brainchild_of_gou"><h2 className='pt-1 mb-3 text-sm hover:underline leading-8'>Origin</h2></Link>
            </div>
          </div>

          <div className='block mt-3 mr-4 ml-4 w-full sm:w-auto'>
            <h1 className=' text-lg text-white'>Make Money With Us</h1>    
            <div className='pt-4 cursor-pointer flex gap-2'>
              <div className=' flex items-baseline gap-2' onClick={showInfo}><h2 className='pt-1 text-sm text-white mb-3 hover:underline leading-9'>Sell on Zempaa</h2>
              <div className=' text-white text-sm h-7 bg-teal-600 p-1 text-center rounded'>coming soon</div>
              </div>
            </div>
            {/* <span className=' text-white text-sm bg-teal-600 p-1 text-center py-2 rounded'>we are hiring</span> */}

            {showDialog && (
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="fixed inset-0 bg-black opacity-50"></div>
            <div className="bg-white rounded-lg p-8 z-50">
              <p className="text-center font-semibold">This feature is Coming soon!</p>
              <button className="mt-4 w-full bg-teal-700 hover:bg-teal-600 text-white py-2 px-4 rounded" onClick={closeDialog}>Close</button>
            </div>
          </div>
        )}

            <Link href="zempaaCareers" className=' flex items-baseline gap-2'>
                  <p className=' mt-2 text-white mb-3 text-sm hover:underline leading-9'>Zempaa careers</p>
                <span className=' text-white text-sm bg-teal-600 p-1 rounded'>we are hiring</span>
                </Link>

          </div>

          <div className='block mt-3 mr-4 ml-4 w-full sm:w-auto text-white'>
            <h1 className='text-lg'>Zempaa Social</h1>    
            <div className='pt-4 cursor-pointer'>
              <div className="flex">
                <Link href="https://www.facebook.com/profile.php?id=61571219755595" passHref>
                  <div className="rounded-full h-8 flex items-center justify-center mr-2 cursor-pointer">
                    <FaFacebook size={22} className="text-white hover:text-teal-500" />
                  </div>
                </Link>

                <Link href="https://youtube.com/@zempaa_stores?si=Ubu_KcGT-MZJiJRj" passHref>
                  <div className="rounded-full ml-3 h-8 flex items-center justify-center mr-2 cursor-pointer">
                    <FaYoutube size={22} className="text-white hover:text-teal-500" />
                  </div>
                </Link>

                {/* <Link href="https://x.com/zempaastores?s=21&t=VGICCuqAq0_8e1tqe1_duw" passHref>
                  <div className="rounded-full w-8 h-8 ml-2 flex items-center justify-center mr-2 cursor-pointer">
                    <FaTwitter size={22} className="text-white hover:text-teal-500" />
                  </div>
                </Link> */}

{/* <Link href="https://x.com/zempaastores?s=21&t=VGICCuqAq0_8e1tqe1_duw" passHref>
      <div className="rounded-full w-8 h-8 ml-2 flex items-center justify-center mr-2 cursor-pointer bg-blck">
        <span className="text-white text-xl font-bold hover:text-teal-500">
          X
        </span>
      </div>
    </Link> */}

                <Link href="https://x.com/zempaastores?s=21&t=VGICCuqAq0_8e1tqe1_duw" passHref>
                  <div className="rounded-full w-8 h-8 flex items-center justify-center mr-2 cursor-pointer">
                    <FaXTwitter size={22} className="text-white hover:text-teal-500" />
                  </div>
                </Link>


                <Link href="https://www.instagram.com/zempaa_official?igsh=N2ptdHZyem9nbnpy&utm_source=qr" passHref>
                  <div className="rounded-full w-8 h-8 flex items-center justify-center mr-2 cursor-pointer">
                    <FaInstagram size={22} className="text-white hover:text-teal-500" />
                  </div>
                </Link>

                <Link href="https://whatsapp.com/channel/0029VaLnUmh7DAWv6TzmBG23" passHref>
                  <div className="rounded-full w-8 h-8 flex items-center justify-center mr-2 cursor-pointer">
                    <FaWhatsapp size={22} className="text-white hover:text-teal-500" />
                  </div>
                </Link>

                {/* <Link href="https://www.whatsapp.com" passHref>
                  <div className="rounded-full w-8 h-8 flex items-center justify-center mr-2 cursor-pointer">
                    <FaLinkedin size={22} className="text-white hover:text-teal-500" />
                  </div>
                </Link> */}

                <Link href="https://www.tiktok.com/@zempaa.stores.official?_t=ZM-8tq4RFPbKVT&_r=1" passHref>
                  <div className="rounded-full w-8 h-8 flex items-center justify-center mr-2 cursor-pointer">
                    <FaTiktok size={22} className="text-white hover:text-teal-500" />
                  </div>
                </Link>
                
              </div>
            </div>
          </div>

          <div onClick={displayInfo} className='block mt-3 mr-4 ml-4 w-full sm:w-auto text-white'>
            <h1 className='text-lg'>Download Our App</h1>    
            <div className='pt-4 cursor-pointer w-44'>
              <img src="/images/mobiledownload.png" alt="mobile download images" />
            </div>
          </div>

        {showInformation && ((
          <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="fixed inset-0 bg-black opacity-50"></div>
          <div className="bg-white rounded-lg p-8 z-50">
              <p className=' text-center text-black font-semibold'>This feature is Coming Soon!</p>
              <button className="mt-4 w-full cursor-pointer bg-teal-700 hover:bg-teal-600 text-white py-2 px-4 rounded"
               onClick={removeInfo}>Close
               </button>
            </div>
          </div>
        ))}

        </div>

        <div className=' flex justify-center items-center gap-1'>
   <p className=' text-white text-sm text-center mt-7 mb-3'>&copy; {new Date().getFullYear()} Zempaa. All rights reserved.</p>
        <p className=' text-white text-sm text-center mt-7 mb-3'>Made with <span style={{color: 'red'}}>❤</span> from Africa</p>
   </div>
        {/* <p className=' text-white text-sm text-center mt-7 mb-3'>&copy; {new Date().getFullYear()} Zempaa. All rights reserved.</p> */}
        
        {showScrollTopButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 p-3 lg:hover:bg-white lg:hover:text-black bg-black text-white rounded-full shadow-lg"
        >
          <FaArrowUp size={20} />
        </button>
      )}


      </footer>
    </div>
  )
}

export default Footer;
