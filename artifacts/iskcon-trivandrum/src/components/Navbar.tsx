import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Facebook, Twitter, Youtube, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import iskconLogo from "@assets/image-removebg-preview_1777306505778.png";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const isHome = location === "/";
  const useDarkText = isScrolled || !isHome;

  const scrollOrNavigate = (id: string) => {
    setIsMenuOpen(false);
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
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          useDarkText ? "bg-background/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-3"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 cursor-pointer min-w-0"
            data-testid="link-home"
          >
            <div className="rounded-full bg-[#fdf6e8] p-1 sm:p-1.5 shadow-md ring-1 ring-primary/30 shrink-0">
              <img
                src={iskconLogo}
                alt="ISKCON Trivandrum Kudappanakunnu"
                className="w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain"
                data-testid="img-navbar-logo"
              />
            </div>
            <span
              className={`hidden sm:inline font-serif font-bold text-sm md:text-lg tracking-wider truncate ${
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

          <div className="hidden md:flex items-center gap-4">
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

          <button
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className={`md:hidden p-2 rounded-md transition-colors ${
              useDarkText
                ? "text-secondary hover:bg-secondary/10"
                : "text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm"
            }`}
            data-testid="button-menu-toggle"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden fixed top-0 right-0 bottom-0 z-50 w-[78%] max-w-xs bg-secondary text-white shadow-2xl flex flex-col"
              data-testid="mobile-menu"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-[#fdf6e8] p-1 shadow ring-1 ring-primary/30">
                    <img
                      src={iskconLogo}
                      alt="ISKCON Trivandrum"
                      className="w-9 h-9 object-contain"
                    />
                  </div>
                  <span className="font-serif font-bold text-sm tracking-wider">
                    ISKCON TRIVANDRUM
                  </span>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-md text-white hover:bg-white/10 transition-colors"
                  data-testid="button-menu-close"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex-1 px-5 py-6 flex flex-col gap-1">
                <Link
                  href="/"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-3 py-3 rounded-md text-base font-medium tracking-widest text-white/90 hover:text-primary hover:bg-white/5 transition-colors"
                  data-testid="link-mobile-home"
                >
                  HOME
                </Link>
                <Link
                  href="/programs"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-3 py-3 rounded-md text-base font-medium tracking-widest text-white/90 hover:text-primary hover:bg-white/5 transition-colors"
                  data-testid="link-mobile-yagnagall"
                >
                  YAGNAGALL
                </Link>
                <Link
                  href="/programs"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-3 py-3 rounded-md text-base font-medium tracking-widest text-white/90 hover:text-primary hover:bg-white/5 transition-colors"
                  data-testid="link-mobile-programs"
                >
                  PROGRAMS
                </Link>
                <button
                  onClick={() => scrollOrNavigate("contact")}
                  className="text-left px-3 py-3 rounded-md text-base font-medium tracking-widest text-white/90 hover:text-primary hover:bg-white/5 transition-colors"
                  data-testid="button-mobile-contact"
                >
                  CONTACT
                </button>
              </nav>

              <div className="border-t border-white/10 px-5 py-5">
                <p className="text-xs uppercase tracking-widest text-white/50 mb-3">Follow</p>
                <div className="flex items-center gap-4">
                  <a
                    href="https://www.facebook.com/manohargauradas"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="p-2.5 rounded-full bg-white/5 hover:bg-primary transition-colors text-white"
                    data-testid="link-mobile-facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="https://twitter.com/manohargauradas"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                    className="p-2.5 rounded-full bg-white/5 hover:bg-primary transition-colors text-white"
                    data-testid="link-mobile-twitter"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.youtube.com/channel/UCMKcvNdZkcWluNLoBdtU_-A"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="p-2.5 rounded-full bg-white/5 hover:bg-primary transition-colors text-white"
                    data-testid="link-mobile-youtube"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
