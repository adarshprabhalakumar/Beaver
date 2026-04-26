import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Facebook, Instagram, Youtube, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location === "/";
  const useDarkText = isScrolled || !isHome;

  const scrollOrNavigate = (id: string) => {
    if (isHome) {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    } else {
      setLocation("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useDarkText ? "bg-background/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 cursor-pointer" data-testid="link-home">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={useDarkText ? "text-primary" : "text-white"}>
            <path d="M12 2C12 2 15 7 15 11C15 15 12 20 12 20C12 20 9 15 9 11C9 7 12 2 12 2Z" fill="currentColor" fillOpacity="0.2"/>
            <path d="M12 2C12 2 19 9 19 14C19 18 12 20 12 20" />
            <path d="M12 2C12 2 5 9 5 14C5 18 12 20 12 20" />
          </svg>
          <span className={`font-serif font-bold text-lg tracking-wider ${useDarkText ? "text-secondary" : "text-white"}`}>
            ISKCON TRIVANDRUM
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/programs"
            className={`text-sm font-medium tracking-widest hover:text-primary transition-colors ${useDarkText ? "text-secondary" : "text-white/90"}`}
            data-testid="link-yagnagall"
          >
            YAGNAGALL
          </Link>
          <Link
            href="/programs"
            className={`text-sm font-medium tracking-widest hover:text-primary transition-colors ${useDarkText ? "text-secondary" : "text-white/90"}`}
            data-testid="link-programs"
          >
            PROGRAMS
          </Link>
          <button
            onClick={() => scrollOrNavigate("contact")}
            className={`text-sm font-medium tracking-widest hover:text-primary transition-colors ${useDarkText ? "text-secondary" : "text-white/90"}`}
            data-testid="button-contact"
          >
            CONTACT
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <a href="#" className={`hover:text-primary transition-colors ${useDarkText ? "text-secondary" : "text-white"}`}><Facebook className="w-5 h-5" /></a>
          <a href="#" className={`hover:text-primary transition-colors ${useDarkText ? "text-secondary" : "text-white"}`}><Instagram className="w-5 h-5" /></a>
          <a href="#" className={`hover:text-primary transition-colors ${useDarkText ? "text-secondary" : "text-white"}`}><Youtube className="w-5 h-5" /></a>
          <a href="#" className={`hover:text-primary transition-colors ${useDarkText ? "text-secondary" : "text-white"}`}><MessageCircle className="w-5 h-5" /></a>
        </div>
      </div>
    </motion.header>
  );
}
