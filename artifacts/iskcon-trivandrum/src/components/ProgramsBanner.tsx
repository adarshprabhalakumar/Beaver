import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { X } from "lucide-react";
import bgImage from "@assets/a2df04_2a512c789c9c445797d3034ed867dc9e~mv2_d_5248_3936_s_4_2_1777220275609.avif";
import personBgImage from "@assets/a2df04_2a512c789c9c445797d3034ed867dc9e~mv2_d_5248_3936_s_4_2_1777221307154.avif";
import personPhoto from "@assets/1_edited_edited_1777220211183.avif";
import templeImg1 from "@assets/a2df04_587a497b191f40f78a3e446c27fa294e~mv2_d_4608_3456_s_4_2_1777221961132.avif";
import templeImg2 from "@assets/a2df04_40d4f1da23ef4bf7a5852be161d536b7~mv2_1777221961134.avif";
import templeImg3 from "@assets/a2df04_65497e1dcc4946f18618ea5f1bd279ea~mv2_d_3872_2592_s_4_2_1777221961136.avif";
import templeImg4 from "@assets/a2df04_165e89ba02a44317a949a74dc5f5ea01~mv2_d_4608_3456_s_4_2_1777221961137.avif";
import templeImg5 from "@assets/a2df04_500ac0e004414b28b2197eeada784847~mv2_d_3264_2448_s_4_2_1777221961139.avif";
import templeImg6 from "@assets/a2df04_3cf1809d0f104475a5599e65631463cb~mv2_d_3648_2736_s_4_2_1777221961140.avif";
import templeImg7 from "@assets/a2df04_cd03a65e5dd44b9eb6da8dc7cd76a9a8~mv2_d_3648_2736_s_4_2_1777221961142.avif";
import templeImg8 from "@assets/a2df04_487a0a6aed964a7c98543f394c3ccd26~mv2_d_3264_2448_s_4_2_1777221961144.avif";
import templeImg9 from "@assets/a2df04_e1ca2b2dc26041c78afc3d3c73816ca4~mv2_d_3840_2160_s_2_1777221961145.avif";

const galleryImages = [
  { src: templeImg1, alt: "Temple Devotional Gathering" },
  { src: templeImg2, alt: "Sacred Temple Moment" },
  { src: templeImg3, alt: "Devotees in Worship" },
  { src: templeImg4, alt: "Temple Festival" },
  { src: templeImg5, alt: "Kirtan Assembly" },
  { src: templeImg6, alt: "Bhakti Gathering" },
  { src: templeImg7, alt: "Sacred Ceremony" },
  { src: templeImg8, alt: "Temple Service" },
  { src: templeImg9, alt: "Devotional Procession" }
];

export default function ProgramsBanner() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1.2]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.4, 1, 1, 0.5]);

  const photoY = useTransform(scrollYProgress, [0, 0.5, 1], ["18%", "0%", "-14%"]);
  const photoX = useTransform(scrollYProgress, [0, 0.5, 1], ["14%", "0%", "-6%"]);
  const photoRotateY = useTransform(scrollYProgress, [0, 0.5, 1], [22, 0, -8]);
  const photoRotateZ = useTransform(scrollYProgress, [0, 0.5, 1], [4, 0, -2]);
  const photoScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1.05, 1.18]);
  const photoZ = useTransform(scrollYProgress, [0, 0.5, 1], [-180, 0, 90]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.15, 0.7, 1]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.25]);
  const photoShadow = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "0 10px 25px rgba(0,0,0,0.35)",
      "0 25px 60px rgba(0,0,0,0.55)",
      "0 45px 100px rgba(0,0,0,0.75)"
    ]
  );

  const textX = useTransform(scrollYProgress, [0, 0.4, 1], ["-8%", "0%", "4%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.5]);
  const headingScale = useTransform(scrollYProgress, [0, 0.4, 1], [0.85, 1, 1.05]);
  const dividerWidth = useTransform(scrollYProgress, [0.1, 0.5], ["0%", "100%"]);
  const sheenOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 0.15, 0]);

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
            style={{ y: bgY, scale: bgScale, opacity: bgOpacity }}
          >
            <img
              src={personBgImage}
              alt="Sacred yajna ambient background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-secondary/85" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-secondary/70 to-black/80" />
          </motion.div>

          <div className="relative z-10 grid md:grid-cols-[2fr_1fr] gap-8 items-center p-6 md:p-10">
            <motion.div style={{ opacity: textOpacity, x: textX }}>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-serif text-primary text-sm tracking-widest uppercase mb-2"
              >
                Spiritual Guide
              </motion.p>
              <motion.h3
                style={{ scale: headingScale, transformOrigin: "left center" }}
                className="font-serif text-3xl md:text-4xl text-white font-bold mb-4"
              >
                <span style={{ textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>Manohar Gaura Das</span>
              </motion.h3>
              <motion.div
                style={{ width: dividerWidth, maxWidth: "5rem" }}
                className="h-px bg-primary mb-4"
              />
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-white/90 leading-relaxed text-base md:text-lg"
              >
                An expert Bhāgavatam speaker, life coach and corporate trainer who explains even
                the most complex philosophy with remarkable clarity.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="text-white/80 leading-relaxed text-base md:text-lg mt-3"
              >
                Secretary of ISKCON Trivandrum – Pallichal, disciple of H.H. Jayapataka Swami
                Maharaj, serving for over 20 years.
              </motion.p>
            </motion.div>
            <div
              className="relative"
              style={{ perspective: "1200px", perspectiveOrigin: "50% 50%" }}
            >
              <motion.div
                className="relative will-change-transform"
                style={{
                  y: photoY,
                  x: photoX,
                  z: photoZ,
                  rotateY: photoRotateY,
                  rotateZ: photoRotateZ,
                  scale: photoScale,
                  transformStyle: "preserve-3d"
                }}
              >
                <motion.div
                  style={{ opacity: glowOpacity, scale: glowScale }}
                  className="absolute -inset-4 bg-gradient-to-br from-primary/70 via-accent/50 to-primary/70 rounded-2xl blur-3xl"
                />
                <motion.div
                  style={{ boxShadow: photoShadow }}
                  className="relative overflow-hidden rounded-xl border-2 border-primary/60"
                >
                  <img
                    src={personPhoto}
                    alt="Manohar Gaura Das"
                    className="w-full h-auto block"
                    data-testid="img-person-photo"
                  />
                  <motion.div
                    style={{ opacity: sheenOpacity }}
                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none"
                  />
                </motion.div>
              </motion.div>
            </div>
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
