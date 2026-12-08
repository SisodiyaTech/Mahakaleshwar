import Navbar from "@/components/Navbar";
import MahakalScrollCanvas from "@/components/MahakalScrollCanvas";
import BhasmaAartiSection from "@/components/BhasmaAartiSection";
import ExploreUjjainSection from "@/components/ExploreUjjainSection";
import StayAndPlanSection from "@/components/StayAndPlanSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F0E7]">
      <Navbar />
      <main>
        <MahakalScrollCanvas />
        <BhasmaAartiSection />
        <ExploreUjjainSection />
        <StayAndPlanSection />
      </main>
      <Footer />
    </div>
  );
}
