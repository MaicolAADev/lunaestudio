import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ServicesSection } from "./components/ServicesSection";
import { TalentSection } from "./components/TalentSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-page text-slate-900">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <TalentSection />
      </main>
      <Footer />
    </div>
  );
}
