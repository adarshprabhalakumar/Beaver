import { motion } from "framer-motion";
import { Link } from "wouter";
import fireBg from "@assets/ChatGPT_Image_Apr_26,_2026,_11_12_14_AM_(1)_1777214040105.png";

const programs: { label: string; to?: string }[] = [
  { label: "ശ്രീമദ് ഭാഗവത സപ്‌താഹം", to: "/saptaham" },
  { label: "ശ്രീമദ് ഭാഗവത സത്രം", to: "/satram" },
  { label: "ശ്രീമദ് രാമായണ നവാഹ യജ്ഞം", to: "/ramayana" },
  { label: "ശ്രീമദ് ഭഗവത്ഗീതാ ജ്ഞാനയജ്ഞം", to: "/gita" }
];

export default function Programs() {
  return (
    <section id="programs" className="py-24 relative overflow-hidden bg-secondary text-white">
      <div className="absolute inset-0">
        <img src={fireBg} alt="Sage teaching disciples in the forest" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-secondary/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2
            className="font-serif text-4xl md:text-5xl text-primary font-bold mb-4"
            style={{ textShadow: "0 2px 12px rgba(0,0,0,0.85), 0 0 30px rgba(0,0,0,0.6)" }}
          >
            Sacred Programs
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
            Regular scripture readings, discourses, and yajñas conducted for the spiritual upliftment of the community.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {programs.map((program, index) => {
            const card = (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden group rounded-lg"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
                <div className="border border-primary/40 bg-black/65 backdrop-blur-md p-6 md:p-8 rounded-lg flex items-center justify-between transition-colors hover:border-primary/80 hover:bg-black/75 shadow-xl">
                  <h3 className="font-serif text-xl md:text-3xl text-white group-hover:text-primary transition-colors">
                    {program.label}
                  </h3>
                  <div className="w-8 h-8 rounded-full border border-primary flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                  </div>
                </div>
              </motion.div>
            );

            return program.to ? (
              <Link
                key={index}
                href={program.to}
                className="block cursor-pointer"
                data-testid={`link-program-${index}`}
              >
                {card}
              </Link>
            ) : (
              <div key={index}>{card}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
