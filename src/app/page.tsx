import SpecialOffers from "@/component/Home/SpecialOffers";
import HeroSection from "@/component/Home/HeroSection";
import Categories from "@/component/Home/Categories";
import ExclusiveOffer from "@/component/Home/ExclusiveOffer";
import OurStory from "@/component/Home/OurStory";
import WhyChooseKanz from "@/component/Home/WhyChooseKanz";
import Newsletter from "@/component/Home/Newsletter";


export default function Home() {
  return (
    <main className="overflow-hidden bg-kanz-ivory">

      {/* Hero Section */}
      <HeroSection />

      {/* Featured Categories */}
      <Categories />

      {/* Special Offers */}
      <SpecialOffers/>
    
      {/* Exclusive Offer */}
      <ExclusiveOffer/>

      {/* Our Story */}
      <OurStory />

      {/* Why Choose KANZ */}
      <WhyChooseKanz/>
     
      {/* Newsletter */}
     <Newsletter />

     
     
    </main>
  );
}
