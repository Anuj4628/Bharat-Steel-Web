import HeroSection from '../components/HeroSection';
import Products from './Products';
import ValueAddedServices from './ValueAddedServices';
import IndustriesWeServe from '../components/IndustriesWeServe';
import ServiceAreas from '../components/ServiceAreas';
import CustomerReviews from '../components/CustomerReviews';
import PremiumCTA from '../components/PremiumCTA';

export default function Home() {
  return (
    <>
      <HeroSection />
      <Products />
      <div className="h-6 bg-[#F4F2EC] sm:h-10" aria-hidden="true" />
      <ValueAddedServices />
      <IndustriesWeServe />
      <ServiceAreas />
      <CustomerReviews />
      <PremiumCTA />
    </>
  );
}
