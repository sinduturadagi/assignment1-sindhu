import ContactSection from "../components/contactSection";
import FeaturesSection from "../components/features";
import Footer from "../components/footer";
import HeroSection from "../components/home/hero";
import TestimonialCarousel from "../components/testimonalSection";
import BrandSection from "../components/brandSection";
import WhoSection from "../components/whoSection";
import SEOSection from "../components/seoSection.js";
import FactSection from "../components/factSection";
import ProjectsSection from "../components/project.js";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <BrandSection />
      <FeaturesSection />
      <WhoSection />
      <ProjectsSection />
      <SEOSection />
      <FactSection />
      <TestimonialCarousel />
      <ContactSection />
      {/* <Footer /> */}
    </div>
  );
}
