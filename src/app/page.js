import BrandMarquee from "@/Components/BrandMarquee";
import DrivingDemand from "@/Components/DrivingDemand";
import FeaturedWork from "@/Components/FeaturedWork";
import Footer from "@/Components/Footer";
import HeroSection from "@/Components/HeroSection";
import InfiniteMarquee from "@/Components/InfiniteMarquee";
import LeaderboardBanner from "@/Components/LeaderboardBanner";
import LegacyMaking from "@/Components/LegacyMaking";
import Navbar from "@/Components/Navbar";
import PopUp from "@/Components/PopUp";
import ReadyToRise from "@/Components/ReadyToRise";
import Services from "@/Components/Services";
import WhatsNew from "@/Components/WhatsNew";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-[#efeeec] font-sans ">
      <PopUp/>
      <LeaderboardBanner/>
      <Navbar/>
      <HeroSection/>
      <BrandMarquee/>
      <DrivingDemand/>
      <FeaturedWork/>
      <Services/>
      <InfiniteMarquee/>
      <LegacyMaking/>
      <WhatsNew/>
      <ReadyToRise/>
      <Footer/>
    </div>
  );
}
