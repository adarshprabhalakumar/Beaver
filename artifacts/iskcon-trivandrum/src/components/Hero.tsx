import { motion } from "framer-motion";
import bannerImage from "@assets/a2df04_2a512c789c9c445797d3034ed867dc9e~mv2_d_5248_3936_s_4_2_1777211438341.jpeg";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-[100dvh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={bannerImage} 
          alt="Fire Yagna Ritual" 
          className="w-full h-full object-cover object-center"
        />
        {/* Fire flicker overlays */}
        <div className="absolute inset-0 fire-flicker-1 mix-blend-screen pointer-events-none" />
        <div className="absolute inset-0 fire-flicker-2 mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-0 fire-glow mix-blend-screen pointer-events-none" />
        {/* Floating embers */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="ember"
              style={{
                left: `${20 + (i * 67) % 60}%`,
                animationDelay: `${(i * 0.4) % 8}s`,
                animationDuration: `${5 + (i % 5)}s`,
                width: `${2 + (i % 4)}px`,
                height: `${2 + (i % 4)}px`,
              }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#311012]/90" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <p className="font-serif text-primary text-xl md:text-2xl mb-4 italic tracking-wide">
            oṁ namo bhagavate vāsudevāya
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-6 drop-shadow-lg">
            ISKCON Trivandrum
          </h1>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-primary/60" />
            <p className="text-white/90 text-lg md:text-xl tracking-widest uppercase font-medium">
              Hare Krishna Center
            </p>
            <div className="h-[1px] w-12 bg-primary/60" />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>
  );
}
