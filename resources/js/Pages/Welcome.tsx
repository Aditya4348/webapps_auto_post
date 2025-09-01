import Header from "@/Components/landingPage/Header";
import HeroSection from "@/Components/landingPage/HeroSection";
import FeaturesSection from "@/Components/landingPage/FeaturesSection";
import PricingSection from "@/Components/landingPage/PricingSection";
import TestimonialsSection from "@/Components/landingPage/TestimonialsSection";
import CTASection from "@/Components/landingPage/CTASection";
import Footer from "@/Components/landingPage/Footer";


const Welcome = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <PricingSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Welcome;
