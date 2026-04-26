import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProgramsBanner from "@/components/ProgramsBanner";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ProgramsBanner />
      <About />
      <Gallery />
      <Footer />
    </div>
  );
}
