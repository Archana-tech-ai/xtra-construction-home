import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import FeaturesSection from "@/components/FeaturesSection";
import AboutSection from "@/components/AboutSection";
import ServicesAndCta from "@/components/ServicesAndCta";
import ProcessSection from "@/components/ProcessSection";
import PortfolioSection from "@/components/PortfolioSection";
import QuoteSection from "@/components/QuoteSection";
import TestimonialsAndLogos from "@/components/TestimonialsAndLogos";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <HeroSlider />
      <FeaturesSection />
      <AboutSection />
      <ServicesAndCta />
      <ProcessSection />
      <PortfolioSection />
      <QuoteSection />
      <TestimonialsAndLogos />
      <Footer />
      <CookieBanner />
    </main>
  );
}
