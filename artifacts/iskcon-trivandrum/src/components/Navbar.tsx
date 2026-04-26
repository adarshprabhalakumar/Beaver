import { motion } from "framer-motion";
import { Link } from "wouter";
import { Facebook, Instagram, Youtube, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo("home")}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={isScrolled ? "text-primary" : "text-white"}>
            <path d="M12 2C12 2 15 7 15 11C15 15 12 20 12 20C12 20 9 15 9 11C9 7 12 2 12 2Z" fill="currentColor" fillOpacity="0.2"/>
            <path d="M12 2C12 2 19 9 19 14C19 18 12 20 12 20" />
            <path d="M12 2C12 2 5 9 5 14C5 18 12 20 12 20" />
          </svg>
          <span className={`font-serif font-bold text-lg tracking-wider ${isScrolled ? "text-secondary" : "text-white"}`}>
            ISKCON TRIVANDRUM
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo("gallery")} className={`text-sm font-medium tracking-widest hover:text-primary transition-colors ${isScrolled ? "text-secondary" : "text-white/90"}`}>YAGNAGALL</button>
          <button onClick={() => scrollTo("programs")} className={`text-sm font-medium tracking-widest hover:text-primary transition-colors ${isScrolled ? "text-secondary" : "text-white/90"}`}>PROGRAMS</button>
          <button onClick={() => scrollTo("contact")} className={`text-sm font-medium tracking-widest hover:text-primary transition-colors ${isScrolled ? "text-secondary" : "text-white/90"}`}>CONTACT</button>
        </nav>

        <div className="flex items-center gap-4">
          <a href="#" className={`hover:text-primary transition-colors ${isScrolled ? "text-secondary" : "text-white"}`}><Facebook className="w-5 h-5" /></a>
          <a href="#" className={`hover:text-primary transition-colors ${isScrolled ? "text-secondary" : "text-white"}`}><Instagram className="w-5 h-5" /></a>
          <a href="#" className={`hover:text-primary transition-colors ${isScrolled ? "text-secondary" : "text-white"}`}><Youtube className="w-5 h-5" /></a>
          <a href="#" className={`hover:text-primary transition-colors ${isScrolled ? "text-secondary" : "text-white"}`}><MessageCircle className="w-5 h-5" /></a>
        </div>
      </div>
    </motion.header>
  );
}
