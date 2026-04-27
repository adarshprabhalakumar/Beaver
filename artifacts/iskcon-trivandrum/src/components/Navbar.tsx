import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Facebook, Twitter, Youtube } from "lucide-react";
import { useEffect, useState } from "react";
import iskconLogo from "@assets/image_1777306230907.png";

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
        useDarkText ? "bg-background/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-3"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 cursor-pointer" data-testid="link-home">
          <div
            className={`rounded-full p-1.5 transition-colors ${
              useDarkText ? "bg-transparent" : "bg-white/85 backdrop-blur-sm shadow-md"
            }`}
          >
            <img
              src={iskconLogo}
              alt="ISKCON Trivandrum Kudappanakunnu"
              className="w-12 h-12 md:w-14 md:h-14 object-contain"
              data-testid="img-navbar-logo"
            />
          </div>
          <span
            className={`hidden sm:inline font-serif font-bold text-base md:text-lg tracking-wider ${
              useDarkText ? "text-secondary" : "text-white"
            }`}
            style={!useDarkText ? { textShadow: "0 2px 8px rgba(0,0,0,0.6)" } : undefined}
          >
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
          <a
            href="https://www.facebook.com/manohargauradas"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className={`hover:text-primary transition-colors ${useDarkText ? "text-secondary" : "text-white"}`}
            data-testid="link-nav-facebook"
          >
            <Facebook className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com/manohargauradas"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className={`hover:text-primary transition-colors ${useDarkText ? "text-secondary" : "text-white"}`}
            data-testid="link-nav-twitter"
          >
            <Twitter className="w-5 h-5" />
          </a>
          <a
            href="https://www.youtube.com/channel/UCMKcvNdZkcWluNLoBdtU_-A"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className={`hover:text-primary transition-colors ${useDarkText ? "text-secondary" : "text-white"}`}
            data-testid="link-nav-youtube"
          >
            <Youtube className="w-5 h-5" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}
