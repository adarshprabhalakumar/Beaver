import { motion } from "framer-motion";
import banner1 from "@assets/image_1777213580613.png";
import banner2 from "@assets/image_1777213594667.png";
import collage from "@assets/image_1777213622109.png";

export default function ProgramsBanner() {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl text-secondary font-bold mb-4">
            Sacred Yajñas & Discourses
          </h2>
          <div className="flex justify-center items-center gap-2">
            <div className="h-px w-12 bg-primary" />
            <div className="w-2 h-2 rotate-45 bg-primary" />
            <div className="h-px w-12 bg-primary" />
          </div>
          <p className="mt-6 text-secondary/70 max-w-2xl mx-auto text-lg">
            Glimpses from our regular scripture readings, fire yajñas, and devotional gatherings.
          </p>
        </div>

        <div className="space-y-8 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-lg shadow-2xl"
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
            className="overflow-hidden rounded-lg shadow-2xl"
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
            className="overflow-hidden rounded-lg shadow-2xl"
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
