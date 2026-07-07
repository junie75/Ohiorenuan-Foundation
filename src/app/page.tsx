import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { FocusAreas } from "@/components/FocusAreas";
import { Footer } from "@/components/Footer";
import { GalleryPreview } from "@/components/Gallery";
import Header from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { Mission } from "@/components/Mission";
import { ServicesSection } from "@/components/ServiceSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <Header />
      <HeroSection />
      <Mission />
      <FocusAreas />
      {/* <AboutSection /> */}
      {/* <ServicesSection /> */}
      <GalleryPreview />
      {/* <ContactSection /> */}
      <Footer />
    </main>
  );
}
