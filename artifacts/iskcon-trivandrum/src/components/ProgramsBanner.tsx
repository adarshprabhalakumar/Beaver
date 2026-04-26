import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { X } from "lucide-react";
import bgImage from "@assets/a2df04_2a512c789c9c445797d3034ed867dc9e~mv2_d_5248_3936_s_4_2_1777220275609.avif";
import personBgImage from "@assets/a2df04_2a512c789c9c445797d3034ed867dc9e~mv2_d_5248_3936_s_4_2_1777221307154.avif";
import personPhoto from "@assets/1_edited_edited_1777220211183.avif";
import gallery1 from "@/assets/gallery-1.png";
import gallery2 from "@/assets/gallery-2.png";
import gallery3 from "@/assets/gallery-3.png";
import gallery4 from "@/assets/gallery-4.png";
import gallery5 from "@/assets/gallery-5.png";
import gallery6 from "@/assets/gallery-6.png";

const galleryImages = [
  { src: gallery1, alt: "Radha Krishna Deities" },
  { src: gallery2, alt: "Fire Yagna" },
  { src: gallery3, alt: "Kirtan Chanting" },
  { src: gallery4, alt: "Brass Lamps" },
  { src: gallery5, alt: "Marigold Altar" },
  { src: gallery6, alt: "Sankirtan Procession" }
];

export default function ProgramsBanner() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.05, 1.15]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.6]);

  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={bgImage} alt="Sacred yajna background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-secondary/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-secondary/60 to-black/70" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <h2
            className="font-serif text-4xl md:text-5xl text-primary font-bold mb-4"
            style={{ textShadow: "0 2px 12px rgba(0,0,0,0.85)" }}
          >
            Sacred Yajñas & Discourses
          </h2>
          <div className="flex justify-center items-center gap-2">
            <div className="h-px w-12 bg-primary" />
            <div className="w-2 h-2 rotate-45 bg-primary" />
            <div className="h-px w-12 bg-primary" />
          </div>
          <p
            className="mt-6 text-white max-w-2xl mx-auto text-lg"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.85)" }}
          >
            Glimpses from our regular scripture readings, fire yajñas, and devotional gatherings
            led by Manohar Gaura Das.
          </p>
        </div>

        <motion.div
          ref={panelRef}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto mb-12 relative overflow-hidden rounded-xl border border-primary/40 shadow-2xl"
        >
          <motion.div
            className="absolute inset-0 z-0"
            style={{ y: bgY, scale: bgScale }}
          >
            <img
              src={personBgImage}
              alt="Sacred yajna ambient background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-secondary/85" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-secondary/70 to-black/80" />
          </motion.div>

          <div className="relative z-10 grid md:grid-cols-[1fr_2fr] gap-8 items-center p-6 md:p-10">
            <motion.div className="relative" style={{ y: photoY }}>
              <div className="absolute -inset-2 bg-gradient-to-br from-primary/40 to-accent/40 rounded-xl blur-xl opacity-70" />
              <div className="relative overflow-hidden rounded-xl border-2 border-primary/60 shadow-2xl">
                <img
                  src={personPhoto}
                  alt="Manohar Gaura Das"
                  className="w-full h-auto block"
                  style={{ transform: "scaleX(-1)" }}
                  data-testid="img-person-photo"
                />
              </div>
            </motion.div>
            <motion.div style={{ opacity: textOpacity }}>
              <p className="font-serif text-primary text-sm tracking-widest uppercase mb-2">
                Spiritual Guide
              </p>
              <h3
                className="font-serif text-3xl md:text-4xl text-white font-bold mb-4"
                style={{ textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}
              >
                Manohar Gaura Das
              </h3>
              <div className="h-px w-20 bg-primary mb-4" />
              <p className="text-white/90 leading-relaxed text-base md:text-lg">
                An expert Bhāgavatam speaker, life coach and corporate trainer who explains even
                the most complex philosophy with remarkable clarity.
              </p>
              <p className="text-white/80 leading-relaxed text-base md:text-lg mt-3">
                Secretary of ISKCON Trivandrum – Pallichal, disciple of H.H. Jayapataka Swami
                Maharaj, serving for over 20 years.
              </p>
            </motion.div>
          </div>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h3
              className="font-serif text-3xl md:text-4xl text-primary font-bold mb-3"
              style={{ textShadow: "0 2px 10px rgba(0,0,0,0.85)" }}
            >
              Temple Gallery
            </h3>
            <div className="flex justify-center items-center gap-2">
              <div className="h-px w-10 bg-primary/60" />
              <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
              <div className="h-px w-10 bg-primary/60" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((image, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer relative group bg-black/30 border border-primary/30 shadow-lg"
                onClick={() => setSelectedImage(image.src)}
                data-testid={`img-gallery-${i}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-secondary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-medium tracking-wider text-sm opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    VIEW
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
              data-testid="button-close-lightbox"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              alt="Gallery Preview"
              className="max-w-full max-h-full object-contain rounded-sm"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
