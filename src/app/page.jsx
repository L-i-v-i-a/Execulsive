// import Image from "next/image";
import HomeNavbar from "./components/HomeNavbar";
import Hero from "./components/Hero";
import Collections from "./components/Collections";
// import SpecialSection from "./components/SpecialSection";
// import FlashSales from "./components/FlashSales";
// import Flavours from "./components/Flavours";
// import JogozOfficialStore from "./components/JogozOfficialStore";
// import SuperMarket  from "./components/Supermarket"
// import CompleteProducts from "./components/CompleteProducts"; 
// import Reduction from "./components/Reduction";
// import Reduction2 from "./components/Reduction2";
// import PepTalks from "./components/PepTalks";
// import Subscribe from "./components/Subscribe";
import Footer from "./components/Footer";
import FlashSales from "./components/FlashSales";
import Selling from "./components/Selling";
import Enhance from "./components/Enhance";
import RecommendedProducts from "./components/RecommendedProduucts";
import ProductsDiscount from "./components/ProductsDiscount";
// import BrowseHistory from  "./components/BrowsingHistory";
// import Countdown from "./components/CountDown";
// import AuthModal from "./components/AuthModal"

export default function Home() {
  return (
    <div>
      {/* <AuthModal /> */}
 {/* <Countdown /> */}
 <HomeNavbar />
 <Hero />
 <FlashSales />
 <Selling />
 <Enhance />
 <RecommendedProducts />
 <ProductsDiscount />
 {/* <SpecialSection />
//  <FlashSales />
 <Valentines />
 <Flavours />
 <JogozOfficialStore />
 <Matric />
 <SuperMarket />
 <CallisRestaurant /> */}
 {/* <MatricContent /> */}
 {/* <CompleteProducts />
 <Reduction />
 <Reduction2 />
 <Products />
 <Products2 /> */}
 {/* <BrowseHistory/> */}
 {/* <PepTalks /> */}
 {/* <Subscribe /> */}
 <Footer />
  </div>
  );
}
