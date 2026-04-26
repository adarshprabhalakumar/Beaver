import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import bgImage from "@assets/a2df04_2a512c789c9c445797d3034ed867dc9e~mv2_d_5248_3936_s_4_2_1777220275609.avif";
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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto mb-12 grid md:grid-cols-[1fr_2fr] gap-8 items-center bg-black/40 backdrop-blur-md border border-primary/40 rounded-xl p-6 md:p-8 shadow-2xl"
        >
          <div className="relative">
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
          </div>
          <div>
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
              Manohar Gaura Das is an expert Bhāgavatam speaker, life coach, motivational speaker
              and corporate trainer. His speciality is in explaining even the most complex
              philosophy in the most understandable way. He is the secretary of ISKCON Trivandrum –
              Pallichal, Kerala, and in-charge of the ISKCON centre at Kudappanakunnu, Trivandrum.
              A disciple of H.H. Jayapataka Swami Maharaj, he has been serving ISKCON for over 20
              years.
            </p>
            <p className="text-white/90 leading-relaxed text-base md:text-lg mt-4">
              He holds a BBA in Marketing and an MBA in Marketing with a specialization in
              Leadership and Training Development. Over the years, he has conducted numerous
              programs including Bhāgavata Saptāham, Bhagavad Gītā discourses and workshops,
              corporate training sessions in companies such as HLL, and workshops like
              "I – Engineering" in engineering colleges, helping people achieve success — both
              material and spiritual.
            </p>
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
