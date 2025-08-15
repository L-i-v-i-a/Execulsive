'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { HiMenu, HiSearch, HiX, HiChevronUp, HiChevronDown } from 'react-icons/hi';
import { FaRegUser } from 'react-icons/fa6';
import { FaAngleDown } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import { RiAccountPinCircleLine } from 'react-icons/ri';
import { BiPurchaseTagAlt } from 'react-icons/bi';
import { MdSave, MdOutlineRecommend } from 'react-icons/md';
import { RiHistoryLine } from 'react-icons/ri';
import { IoReturnDownBackOutline } from 'react-icons/io5';
import { useHomeNavbar } from '../contextHomeNavbar/ContextHomeNavbar';
import { MdOutlineShoppingCart } from 'react-icons/md';
import { useCart } from '../context/CartContext';

const HomeNavbar = () => {
  const { allProducts } = useHomeNavbar(); // Removed allTags
  const router = useRouter();
  let cartCount = 0;
  try {
    const { cartCount: count } = useCart();
    cartCount = count;
  } catch (error) {
    console.error('Cart context error:', error.message);
  }

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [show, setShow] = useState(false);
  const [showUser, setShowUser] = useState(false);
  const [userDetail, setUserDetail] = useState(false);
  const [clickedProduct, setClickedProduct] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const dropdownRef = useRef(null);
  const [toggleDesktopMenu, setToggleDesktopMenu] = useState(false);
  const [showArrivals, setShowArrivals] = useState(false);
  const [moreProducts, setMoreProducts] = useState(false);
  const [jogozProducts, setJogozProducts] = useState(false);
  const [beautyProducts, setBeautyProducts] = useState(false);
  const [fashionProducts, setFashionProducts] = useState(false);
  const [fitnessProducts, setFitnessProducts] = useState(false);
  const [miniTech, setMiniTech] = useState(false);
  const [zempaaBooks, setZempaaBooks] = useState(false);
  const [schoolDeals, setSchoolDeals] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [username, setUsername] = useState(null);

  useEffect(() => {
    if (toggleDesktopMenu || showDialog || menuOpen || userDetail) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [toggleDesktopMenu, showDialog, menuOpen, userDetail]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUsername = localStorage.getItem('username');
      setUsername(savedUsername);
    }
  }, []);

  function userTime() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    else if (hour < 18) return 'Good Afternoon';
    else return 'Good Evening';
  }

  const userGreeting = () => {
    return username ? `${userTime()}, ${username}` : '';
  };

  function toggleBeautyProducts() {
    setBeautyProducts(!beautyProducts);
  }

  function toggleFashionProducts() {
    setFashionProducts(!fashionProducts);
  }

  function toggleFitnessProducts() {
    setFitnessProducts(!fitnessProducts);
  }

  function toggleMiniTechProducts() {
    setMiniTech(!miniTech);
  }

  function toggleZempaaBooks() {
    setZempaaBooks(!zempaaBooks);
  }

  function toggleSchoolDeals() {
    setSchoolDeals(!schoolDeals);
  }

  function toggleJogozProducts() {
    setJogozProducts(!jogozProducts);
  }

  function toggleMoreProducts() {
    setMoreProducts(!moreProducts);
  }

  function newArrivals() {
    setShowArrivals(!showArrivals);
  }

  function handleToggleDesktopMenu() {
    setToggleDesktopMenu(!toggleDesktopMenu);
  }

  function clearDesktopMenu() {
    setToggleDesktopMenu(false);
  }

  const toggleUserDetails = () => {
    setShowUser(!showUser);
  };
const handleProductClick = (productTitle) => {
  setSearchQuery(productTitle);
  router.push(`/search?query=${encodeURIComponent(productTitle)}`);
  setFilteredProducts([]);
  setSearchQuery('');
};

const handleSubmit = (e) => {
  e.preventDefault();
  if (!searchQuery.trim()) return;
  router.push(`/search?query=${encodeURIComponent(searchQuery)}`);
  setFilteredProducts([]);
  setSearchQuery('');
};

const handleSearch = (query) => {
  setSearchQuery(query);
  if (query.trim() === '') {
    setFilteredProducts([]);
    return;
  }
  const filteredProducts = allProducts.filter((product) =>
    (
      product.title?.toLowerCase().includes(query.toLowerCase()) ||
      product.description?.toLowerCase().includes(query.toLowerCase()) ||
      product.category?.toLowerCase().includes(query.toLowerCase())
    )
  );
  setFilteredProducts(filteredProducts);
};

  const [dropdownOpen, setDropdownOpen] = useState({
    newArrivals: false,
    moreProducts: false,
    jogozStore: false,
    beautyWellness: false,
    fashion: false,
    fitness: false,
    miniTech: false,
    zempaaBooks: false,
    schoolDeals: false,
  });

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const toggleDropdown = (dropdown) => {
    setDropdownOpen({ ...dropdownOpen, [dropdown]: !dropdownOpen[dropdown] });
  };

  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = (event) => {
      event.stopPropagation();
    };
    if (menuOpen && menuRef.current) {
      menuRef.current.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (menuRef.current) {
        menuRef.current.removeEventListener('scroll', handleScroll);
      }
    };
  }, [menuOpen]);

  const handleMouseEnter = () => {
    setShow(true);
  };

  const handleMouseLeave = () => {
    setShow(false);
  };

  function showVisibility() {
    setIsVisible(true);
  }

  function hideVisibility() {
    setIsVisible(false);
  }

  const handleMouseEnterUser = () => {
    setShowUser(true);
  };

  const handleMouseLeaveUser = () => {
    setShowUser(false);
  };

  function showUserDetails() {
    setShowUser(true);
  }

  function hideUserDetails() {
    setShowUser(false);
  };

  const userInfo = () => {
    setUserDetail((prev) => !prev);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setUserDetail(false);
    }
  };

  useEffect(() => {
    if (userDetail) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [userDetail]);

  function showInfo() {
    setShowDialog(true);
  }

  function closeDialog() {
    setShowDialog(false);
  }

  return (
    <nav className="fixed top-0 w-full mb-7 bg-white text-black z-40">
      <div className="hidden text-md lg:flex lg:justify-between lg:items-center lg:px-6 lg:py-10 h-16">
        <div className="flex items-center space-x-10">
          <Link className="cursor-pointer" href="/">
            <h1 className="font-bold text-black lg:text-2xl">Exclusive</h1>
          </Link>
          <div
            className="relative inline-block"
            onMouseEnter={showVisibility}
            onMouseLeave={hideVisibility}
          >
            <div className="group">
              <h2 className="ml-4 flex items-center gap-2 text-black cursor-pointer group-hover:text-black">
                New Arrivals
                {isVisible ? (
                  <HiChevronUp
                    className="flex items-center gap-2 text-black cursor-pointer group-hover:text-black"
                    size={30}
                  />
                ) : (
                  <HiChevronDown
                    className="flex items-center gap-2 text-black cursor-pointer group-hover:text-black"
                    size={30}
                  />
                )}
              </h2>
            </div>
            {isVisible && (
              <div className="absolute left-0 ml-4 mt-0 p-2 w-48 bg-black rounded-md text-white">
                <div className="flex flex-col text-sm">
                  <Link className="mb-3 hover:text-teal-400" href="/menTops">
                    Men tops
                  </Link>
                  <Link className="mb-3 hover:text-teal-400" href="/menFlats">
                    Flat footwears
                  </Link>
                  <Link className="mb-3 hover:text-teal-400" href="/powerbanks">
                    Powerbanks
                  </Link>
                  <Link className="mb-3 hover:text-teal-400" href="/food-page">
                    Food
                  </Link>
                  <Link className="mb-3 hover:text-teal-400" href="/fragrance">
                    Fragrance
                  </Link>
                </div>
              </div>
            )}
          </div>
          <div
            className="relative inline-block"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="group">
              <h2 className="ml-4 flex items-center gap-2 group-hover:text-black text-black cursor-pointer">
                More
                {show ? (
                  <HiChevronUp
                    className="flex group-hover:text-black items-center gap-2 text-black cursor-pointer"
                    size={30}
                  />
                ) : (
                  <HiChevronDown
                    size={30}
                    className="flex items-center gap-2 group-hover:text-black text-black cursor-pointer"
                  />
                )}
              </h2>
            </div>
            {show && (
              <div className="absolute right-0 mt-0 p-2 w-36 bg-black rounded-md text-white">
                <div className="flex flex-col text-sm">
                  <Link
                    className="mb-3 block hover:text-teal-400"
                    href="/menFitnessWear"
                  >
                    Men Fitness
                  </Link>
                  <Link
                    className="mb-3 block hover:text-teal-400"
                    href="/latest-shoes-page"
                  >
                    Latest Shoes
                  </Link>
                  <Link
                    className="mb-3 block hover:text-teal-400"
                    href="/jogoz-official-store"
                  >
                    Jogoz Stores
                  </Link>
                  <Link
                    className="mb-3 block hover:text-teal-400"
                    href="/menBelts"
                  >
                    Men Belts
                  </Link>
                  <Link
                    className="block hover:text-teal-400"
                    href="/womenFashion"
                  >
                    Women Fashion
                  </Link>
                </div>
              </div>
            )}
          </div>
          <div className="flex justify-center mt-3">
            {isFocused && (
              <div className="fixed inset-0 bg-black opacity-60 z-40"></div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="rounded-md flex relative z-50">
                <style jsx>{`
                  div::-webkit-scrollbar {
                    display: none;
                  }
                  @media (max-width: 320px) {
                    input {
                      width: 90%;
                    }
                  }
                `}</style>
                <input
                  type="text"
                  name="query"
                  placeholder="Search for products..."
                  className="jsx-e559d4755866906f px-4 py-2 outline-none text-base rounded-l-md w-72 text-black"
                  data-has-listeners="true"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                />
                <button
                  type="submit"
                  className="bg-black text-white px-4 py-3 rounded-r-md"
                >
                  <HiSearch size={19} />
                </button>
                {searchQuery &&
                  (filteredProducts.length > 0 ? (
                    <div className="absolute top-12 left-0 w-full bg-white shadow-lg rounded-md max-h-60 overflow-y-auto scrollbar-hide">
                      {filteredProducts.map((product) => (
                        <div
                          key={product.id}
                          className="p-4 hover:bg-gray-200 text-sm cursor-pointer flex items-center"
                          onClick={() => handleProductClick(product.title)}
                        >
                          {product.main_image ? (
                            <img
                              src={product.main_image}
                              alt={product.title}
                              className="w-9 h-9 mr-2 rounded"
                            />
                          ) : (
                            <div className="w-8 h-8 mr-2 flex items-center justify-center bg-gray-200 text-gray-500">
                              N/A
                            </div>
                          )}
                          <span>{product.title}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="absolute top-12 left-0 w-full bg-white shadow-lg rounded-md max-h-60 overflow-y-auto scrollbar-hide z-40">
                      <p className="text-sm p-4">Products not found</p>
                    </div>
                  ))}
              </div>
            </form>
          </div>
        </div>
        <div className="flex items-center">
          <div
            className="relative inline-block"
            onMouseEnter={handleMouseEnterUser}
            onMouseLeave={handleMouseLeaveUser}
          >
            <h2
              onClick={toggleUserDetails}
              className="gap-2 text-black flex justify-center hover:text-black cursor-pointer"
            >
              <p className="hidden md:block text-black">{userGreeting()}</p>
              {!username && (
                <>
                  username
                  <FaRegUser size={24} />
                  <p>Account</p>
                </>
              )}
            </h2>
            {showUser && (
              <div className="absolute right-0 mr-0 mt-0 p-2 w-48 bg-black rounded-md text-white shadow-xl">
                <div className="flex flex-col text-sm">
                  <Link
                    className="mb-4 mt-3 flex items-center gap-2 hover:text-teal-400"
                    href="/zempaaAccount"
                  >
                    <RiAccountPinCircleLine size={20} /> My Account
                  </Link>
                  <Link
                    className="mb-4 flex items-center gap-2 hover:text-teal-400"
                    href="/orders"
                  >
                    <BiPurchaseTagAlt size={20} /> Orders
                  </Link>
                  <Link
                    className="mb-4 flex items-center gap-2 hover:text-teal-400"
                    href="/savedItems"
                  >
                    <MdSave size={20} /> Saved Items
                  </Link>
                  <Link
                    className="mb-4 flex items-center gap-2 hover:text-teal-400"
                    href="/recommendations"
                  >
                    <MdOutlineRecommend size={20} /> Recommendations
                  </Link>
                  <Link
                    className="mb-1 flex items-center gap-2 hover:text-teal-400"
                    href="/returns&refunds"
                  >
                    <IoReturnDownBackOutline size={20} /> Returns & Refunds
                  </Link>
                  <Link
                    className="mb-1 flex items-center gap-2 hover:text-teal-400"
                    href="/signin"
                  >
                    <IoReturnDownBackOutline size={20} /> Sign in
                  </Link>
                  <Link
                    className="mb-1 flex items-center gap-2 hover:text-teal-400"
                    href="/signup"
                  >
                    <IoReturnDownBackOutline size={20} /> Sign up
                  </Link>
                </div>
              </div>
            )}
          </div>
          <Link
            className="ml-4 hover:text-black text-black cursor-pointer relative"
            href="/cart"
          >
            <MdOutlineShoppingCart size={26} />
            {cartCount > 0 && (
              <span className="absolute top-0 font-bold right-0 bg-black text-white rounded-full text-xs w-5 h-5 flex items-center justify-center transform translate-x-2 -translate-y-2">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
      <div className="lg:hidden px-2 py-2 top-0 fixed w-full mb-7 bg-white text-black z-50">
        <div className="flex justify-between">
          <div className="flex gap-3 items-center">
            <button onClick={toggleMenu}>
              <HiMenu className="text-black h-8 w-8" /> {/* Fixed icon color */}
            </button>
            <Link href={"/"} className=' cursor-pointer'>
            <h1 className="font-bold text-black">Exclusive</h1>
            </Link>
          </div>
          <div className="flex items-center">
            <div ref={dropdownRef} className="relative inline-block">
              <div
                onClick={userInfo}
                className="gap-1 items-center lg:hover:text-black text-black flex justify-center cursor-pointer"
              >
                <p className='text-black'>Account</p>
              </div>
              {userDetail && (
                <>
                  <div
                    onClick={() => setUserDetail(false)}
                    className="fixed inset-0 bg-black opacity-50 z-40"
                  ></div>
                  <div className="absolute right-0 mr-0 mt-1 p-2 w-44 bg-black rounded-md text-white shadow-xl z-50">
                    <div className="flex flex-col text-sm">
                      <p>Hello</p>
                      <Link href="/zempaaAccount">
                        <div
                          className="mb-3 flex items-center gap-2 mt-3 hover:text-teal-400"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <RiAccountPinCircleLine size={20} /> My Account
                        </div>
                      </Link>
                      <Link href="/orders">
                        <div
                          className="mb-3 flex items-center gap-2 mt-1 hover:text-teal-400"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <BiPurchaseTagAlt size={20} /> Orders
                        </div>
                      </Link>
                      <Link href="/savedItems">
                        <div
                          className="mb-3 flex items-center mt-1 gap-2 hover:text-teal-400"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MdSave size={20} /> Saved Items
                        </div>
                      </Link>
                      <Link href="/recommendedForYou">
                        <div
                          className="mb-3 flex mt-1 items-center gap-2 hover:text-teal-400"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MdOutlineRecommend size={20} /> Recommendations
                        </div>
                      </Link>
                      <Link href="/browsingHistory">
                        <div
                          className="mb-3 flex mt-1 items-center gap-2 hover:text-teal-400"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <RiHistoryLine size={20} /> Browsing History
                        </div>
                      </Link>
                      <Link href="/returns&refunds">
                        <div
                          className="mb-1 flex items-center mt-1 gap-2 hover:text-teal-400"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <IoReturnDownBackOutline size={20} /> Returns & Refunds
                        </div>
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>
            <Link
              className="ml-2 text-black cursor-pointer relative"
              href="/cart"
            >
              <MdOutlineShoppingCart size={26} />
              {cartCount > 0 && (
                <span className="absolute top-0 font-bold right-0.5 bg-black text-white rounded-full text-xs w-5 h-5 flex items-center justify-center transform translate-x-2 -translate-y-2">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
        <div className="flex justify-center mt-3">
          {isFocused && (
            <div className="fixed inset-0 bg-black opacity-60 z-10"></div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="rounded-md flex border-teal-600 relative z-30">
              <style jsx>{`
                div::-webkit-scrollbar {
                  display: none;
                }
                @media (max-width: 320px) {
                  input {
                    width: 90%;
                  }
                }
              `}</style>
              <input
                type="text"
                name="query"
                placeholder="Search for products..."
                className="jsx-e559d4755866906f px-4 py-2 outline-none text-base rounded-l-md w-72 text-black"
                data-has-listeners="true"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              />
              <button
                type="submit"
                className="bg-black text-white px-4 py-3 rounded-r-md"
              >
                <HiSearch size={19} />
              </button>
              {searchQuery &&
                (filteredProducts.length > 0 ? (
                  <div className="absolute top-12 left-0 w-full bg-white shadow-lg rounded-md max-h-60 overflow-y-auto scrollbar-hide">
                    {filteredProducts.map((product) => (
                      <div
                        key={product.id}
                        className="p-4 hover:bg-gray-200 text-sm cursor-pointer flex items-center"
                        onClick={() => handleProductClick(product.title)}
                      >
                        {product.main_image ? (
                          <img
                            src={product.main_image}
                            alt={product.title}
                            className="w-9 h-9 mr-2 rounded"
                          />
                        ) : (
                          <div className="w-8 h-8 mr-2 flex items-center justify-center bg-gray-200 text-gray-500">
                            N/A
                          </div>
                        )}
                        <span>{product.title}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="absolute top-12 left-0 w-full bg-white shadow-lg rounded-md max-h-60 overflow-y-auto scrollbar-hide z-40">
                    <p className="text-sm p-4">Products not found</p>
                  </div>
                ))}
            </div>
          </form>
        </div>
      </div>
      {menuOpen && (
        <div
          className="fixed top-0 left-0 w-full h-full bg-black opacity-70 z-40"
          onClick={toggleMenu}
        ></div>
      )}
      {menuOpen && (
        <div
          ref={menuRef}
          className="lg:hidden fixed top-0 left-0 w-4/5 h-full bg-teal-800 text-white overflow-y-auto z-50"
        >
          <Link href="/">
            <h1 className="font-bold text-black p-5">Exclusive</h1>
          </Link>
          <div className="px-5 py-3">
            <div className="flex justify-between gap-2 mt-4 mb-3">
              <Link
                href="/"
                className="bg-slate-900 text-center w-full rounded-2xl text-sm font-bold hover:bg-white hover:text-black p-2"
              >
                Hello
              </Link>
              <Link
                href="/signup"
                className="bg-slate-900 w-full rounded-2xl text-center text-sm font-bold hover:bg-white hover:text-black p-2"
              >
                Sign Up
              </Link>
            </div>
            <hr className="mt-4" />
            <Link className="mt-3 block text-sm" href="/signup">
              Sign Up
            </Link>
            <hr className="mt-2" />
            <Link className="mt-5 mb-5 block text-sm" href="/">
              My ZEMPAA
            </Link>
            <Link
              className="mt-5 mb-3 block text-sm"
              href="/recently-viewed-page"
            >
              Recently Viewed
            </Link>
            <Link className="mt-5 mb-3 block text-sm" href="/savedItems">
              Saved Items
            </Link>
            <Link className="mt-5 mb-3 block text-sm" href="/orders">
              Orders
            </Link>
            <Link className="mt-5 mb-3 block text-sm" href="/returns&refunds">
              Returns & refunds
            </Link>
            <hr className="mt-2" />
            <div className="relative">
              <div className={dropdownOpen.newArrivals ? 'mb-20' : ''}>
                <h2
                  className="text-lg cursor-pointer mt-2 py-2 flex items-center justify-between"
                  onClick={() => toggleDropdown('newArrivals')}
                >
                  New Arrivals
                  {dropdownOpen.newArrivals ? (
                    <HiChevronUp size={30} className="ml-1" />
                  ) : (
                    <HiChevronDown size={30} className="ml-1" />
                  )}
                </h2>
                {dropdownOpen.newArrivals && (
                  <div className="absolute mb-3 w-full text-lg py-2 flex flex-col">
                    <Link className="mb-3" href="/womenCropTops">
                      Women Crop tops
                    </Link>
                    <Link className="mb-3" href="/food-page">
                      Food
                    </Link>
                  </div>
                )}
              </div>
            </div>
            <h2
              className="text-md cursor-pointer flex justify-between py-2 mb-3"
              onClick={() => toggleDropdown('moreProducts')}
            >
              More Products
              {dropdownOpen.moreProducts ? (
                <HiChevronUp size={30} className="ml-1" />
              ) : (
                <HiChevronDown size={30} className="ml-1" />
              )}
            </h2>
            {dropdownOpen.moreProducts && (
              <div
                className="absolute mb-3 w-full text-lg py-2 flex flex-col"
                style={{ marginTop: '-20px' }}
              >
                <Link className="mb-2 mt-2" href="/menFitnessWear">
                  Men fitness
                </Link>
                <Link className="mb-2 mt-2" href="/latest-shoes-page">
                  Latest shoes
                </Link>
              </div>
            )}
            <div className={dropdownOpen.moreProducts ? 'mb-24' : ''}></div>
            <h1 className="mt-5 mb-2 font-bold text-black text-xl">
              Shop by Departments
            </h1>
            <div className="relative">
              <div className={dropdownOpen.jogozStore ? 'mb-32' : ''}>
                <h2
                  className="text-lg flex cursor-pointer justify-between py-3.5"
                  onClick={() => toggleDropdown('jogozStore')}
                >
                  Jogoz Store
                  {dropdownOpen.jogozStore ? (
                    <HiChevronUp size={30} className="ml-1" />
                  ) : (
                    <HiChevronDown size={30} className="ml-1" />
                  )}
                </h2>
                {dropdownOpen.jogozStore && (
                  <div className="absolute w-full py-2 text-lg">
                    <Link href="/jogoz-Tissue" className="block py-2">
                      Jogoz tissue
                    </Link>
                  </div>
                )}
              </div>
            </div>
            <div className="relative">
              <div className={dropdownOpen.beautyWellness ? 'mb-24' : ''}>
                <h2
                  className="text-lg cursor-pointer flex justify-between py-3.5"
                  onClick={() => toggleDropdown('beautyWellness')}
                >
                  Beauty and Wellness
                  {dropdownOpen.beautyWellness ? (
                    <HiChevronUp size={30} className="ml-1" />
                  ) : (
                    <HiChevronDown size={30} className="ml-1" />
                  )}
                </h2>
                {dropdownOpen.beautyWellness && (
                  <div className="absolute w-full py-2 text-lg">
                    <Link href="/oralCare" className="block py-2">
                      Oral care
                    </Link>
                    <Link href="/skinCare" className="block py-2">
                      Skin care
                    </Link>
                  </div>
                )}
              </div>
            </div>
            <div className="relative">
              <div className={dropdownOpen.fashion ? 'mb-44' : ''}>
                <h2
                  className="text-lg cursor-pointer flex justify-between py-3.5"
                  onClick={() => toggleDropdown('fashion')}
                >
                  Fashion
                  {dropdownOpen.fashion ? (
                    <HiChevronUp size={30} className="ml-1" />
                  ) : (
                    <HiChevronDown size={30} className="ml-1" />
                  )}
                </h2>
                {dropdownOpen.fashion && (
                  <div className="absolute w-full py-2 text-lg">
                    <Link href="/menJeans" className="block py-2">
                      Men Jeans
                    </Link>
                    <Link href="/menTops" className="block py-2">
                      Men Tops
                    </Link>
                    <Link href="/womenCropTops" className="block py-2">
                      Women Crop tops
                    </Link>
                  </div>
                )}
              </div>
            </div>
            <div className="relative">
              <div className={dropdownOpen.fitness ? 'mb-32' : ''}>
                <h2
                  className="text-lg cursor-pointer flex justify-between py-3.5"
                  onClick={() => toggleDropdown('fitness')}
                >
                  Fitness
                  {dropdownOpen.fitness ? (
                    <HiChevronUp size={30} className="ml-1" />
                  ) : (
                    <HiChevronDown size={30} className="ml-1" />
                  )}
                </h2>
                {dropdownOpen.fitness && (
                  <div className="absolute w-full py-2 text-lg">
                    <Link href="/menSportJerseys" className="block py-2">
                      Sport Jerseys
                    </Link>
                    <Link href="/menSportShoes" className="block py-2">
                      Men Sport Shoes
                    </Link>
                  </div>
                )}
              </div>
            </div>
            <div className="relative">
              <div className={dropdownOpen.miniTech ? 'mb-24' : ''}>
                <h2
                  className="text-lg cursor-pointer flex justify-between py-3.5"
                  onClick={() => toggleDropdown('miniTech')}
                >
                  Mini Tech
                  {dropdownOpen.miniTech ? (
                    <HiChevronUp size={30} className="ml-1" />
                  ) : (
                    <HiChevronDown size={30} className="ml-1" />
                  )}
                </h2>
                {dropdownOpen.miniTech && (
                  <div className="absolute w-full py-2 text-lg">
                    <Link href="/airpods&earpiece" className="block py-2">
                      Airpods & Earpiece
                    </Link>
                    <Link href="/powerbanks" className="block py-2">
                      Powerbanks
                    </Link>
                  </div>
                )}
              </div>
            </div>
            <div className="relative">
              <div className={dropdownOpen.zempaaBooks ? 'mb-24' : ''}>
                <h2
                  className="text-lg cursor-pointer flex justify-between py-3.5"
                  onClick={() => toggleDropdown('zempaaBooks')}
                >
                  Zempaa Books
                  {dropdownOpen.zempaaBooks ? (
                    <HiChevronUp size={30} className="ml-1" />
                  ) : (
                    <HiChevronDown size={30} className="ml-1" />
                  )}
                </h2>
                {dropdownOpen.zempaaBooks && (
                  <div className="absolute w-full text-lg py-2">
                    <Link href="/inspirationalNovels" className="block py-2">
                      Self-help
                    </Link>
                    <Link href="/business&tech-books" className="block py-2">
                      Business and Science
                    </Link>
                  </div>
                )}
              </div>
            </div>
            <div className="relative">
              <div className={dropdownOpen.schoolDeals ? 'mb-36' : ''}>
                <h2
                  className="text-lg cursor-pointer flex justify-between py-3.5"
                  onClick={() => toggleDropdown('schoolDeals')}
                >
                  School Deals
                  {dropdownOpen.schoolDeals ? (
                    <HiChevronUp size={30} className="ml-1" />
                  ) : (
                    <HiChevronDown size={30} className="ml-1" />
                  )}
                </h2>
                {dropdownOpen.schoolDeals && (
                  <div className="absolute w-full py-2 text-lg">
                    <Link href="/school-deals-page" className="block py-2">
                      School Items
                    </Link>
                  </div>
                )}
              </div>
            </div>
            <Link className="mt-3 block text-lg" href="/womenFashion">
              Women's Fashion
            </Link>
            <Link className="mt-7 block text-lg" href="/menFashion">
              Men's Fashion
            </Link>
            <Link className="mt-7 block text-lg" href="/food">
              Food
            </Link>
            <Link className="mt-7 block text-lg" href="/contactUs">
              Contact
            </Link>
            {showDialog ? (
              <div className="fixed inset-0 flex items-center justify-center z-50">
                <div className="fixed inset-0 bg-black opacity-50"></div>
                <div className="bg-white rounded-lg p-8 z-50">
                  <p className="text-center text-black">
                    This feature is Coming soon!
                  </p>
                  <button
                    className="mt-4 w-full bg-teal-700 hover:bg-teal-600 text-white py-2 px-4 rounded"
                    onClick={closeDialog}
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <h2
                onClick={showInfo}
                className="mt-7 block text-lg cursor-pointer"
              >
                Sell on Zempaa
              </h2>
            )}
          </div>
          <button
            onClick={toggleMenu}
            className="absolute top-0 right-0 mr-4 mt-2"
          >
            <HiX className="h-6 w-6" />
          </button>
        </div>
      )}
    </nav>
  );
};

export default HomeNavbar;
