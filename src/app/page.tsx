import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import PositioningStatement from "@/components/PositioningStatement";
import MaterialPhilosophy from "@/components/MaterialPhilosophy";
import ColorSystem from "@/components/ColorSystem";
import TechnicalPerformance from "@/components/TechnicalPerformance";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#0B0B0B] min-h-screen">
      <NavBar />
      <HeroSection />
      <PositioningStatement />
      <MaterialPhilosophy />
      <ColorSystem />
      <TechnicalPerformance />
      <ContactSection />
      <Footer />
    </main>
  );
}
