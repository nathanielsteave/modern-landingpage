import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import FeaturesSection from "../components/Features";
import CTASection from "../components/CTASection";
import TestimonialsSection from "../components/TestimonialsSection";
import Footer from "../components/Footer";
import PricingSection from "../components/PricingSection";

export default function Home() {
  return (
    <main className="bg-gray-50 min-h-screen">
      <Navbar />
      <Hero />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
