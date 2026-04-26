import { motion } from "framer-motion";
import banner1 from "@assets/image_1777213580613.png";
import banner2 from "@assets/image_1777213594667.png";
import collage from "@assets/image_1777213622109.png";
import bgImage from "@assets/a2df04_2a512c789c9c445797d3034ed867dc9e~mv2_d_5248_3936_s_4_2_1777220275609.avif";
import personPhoto from "@assets/1_edited_edited_1777220211183.avif";

export default function ProgramsBanner() {
  return (
    <section className="py-24 relative overflow-hidden">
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
            led by Mukunda Datta Das.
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
                alt="Mukunda Datta Das"
                className="w-full h-auto block"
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
              Mukunda Datta Das
            </h3>
            <div className="h-px w-20 bg-primary mb-4" />
            <p className="text-white/90 leading-relaxed text-base md:text-lg">
              A devoted teacher of Vedic wisdom, Mukunda Datta Das has been guiding seekers in
              Trivandrum through scripture readings, fire yajñas, and spiritual discourses,
              illuminating the path of bhakti for the upliftment of the community.
            </p>
          </div>
        </motion.div>

        <div className="space-y-8 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-lg shadow-2xl border border-primary/30"
          >
            <img
              src={banner1}
              alt="Sacred programs banner with sacred fire yajna"
              className="w-full h-auto block"
              data-testid="img-programs-banner-1"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="overflow-hidden rounded-lg shadow-2xl border border-primary/30"
          >
            <img
              src={banner2}
              alt="Sacred programs with Mukunda Datta Das"
              className="w-full h-auto block"
              data-testid="img-programs-banner-2"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="overflow-hidden rounded-lg shadow-2xl border border-primary/30"
          >
            <img
              src={collage}
              alt="Devotional gatherings collage"
              className="w-full h-auto block"
              data-testid="img-programs-collage"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
