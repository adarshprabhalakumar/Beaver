import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import fireBg from "@assets/ChatGPT_Image_Apr_26,_2026,_11_12_14_AM_(1)_1777214040105.png";
import sukadevaImg from "@assets/image_1777305424247.png";

const schedule = [
  { time: "എല്ലാ ദിവസവും", item: "പാരായണം (മൂലഭാഗവതം)" },
  { time: "വൈകുന്നേരം 4.00 – 8.30", item: "പാരായണം തുടരുന്നു" },
  { time: "പ്രഭാഷണം", item: "10 മണിക്കൂർ" },
  { time: "ഉച്ചക്ക് 1.30 – 2.30", item: "ഭജനാമൃതം" },
  { time: "ഉച്ചക്ക് 2.30 – 3.30", item: "ഭാഗവത പ്രശ്‌നോത്തരി" },
  { time: "രാത്രി 7.00", item: "ദൃശ്യാവിഷ്‌കരണത്തോടുകൂടി കഥാ പ്രഭാഷണം" },
  { time: "രാത്രി 9.00", item: "കുട്ടികളുടെ ഹൃദയം കവരുന്ന ഉണ്ണിക്കണ്ണന്റെ അനിമേറ്റഡ് സിനിമാപ്രദർശനം" }
];

const highlights = [
  {
    title: "മുഖ്യ ആചാര്യൻ",
    body: "മുഖ്യ ആചാര്യന്റെ നേതൃത്വത്തിൽ പരമ്പരാഗതമായി നിർവ്വഹിക്കപ്പെടുന്ന വിശിഷ്ട ജ്ഞാനയജ്ഞം."
  },
  {
    title: "എട്ട് ഉപാചാര്യന്മാർ",
    body: "എട്ട് ഉപാചാര്യന്മാർ ഒരുമിച്ച് വേദമന്ത്രങ്ങളും ഭാഗവത ശ്ലോകങ്ങളും പാരായണം ചെയ്യുന്ന അനുഭവം."
  },
  {
    title: "പത്ത് ദിവസം",
    body: "പത്ത് ദിവസത്തെ തുടർച്ചയായ പാരായണം, പ്രഭാഷണം, ഭജനം, പ്രശ്‌നോത്തരി — സമ്പൂർണ്ണ ജ്ഞാനയജ്ഞം."
  }
];

export default function BhagavataSatram() {
  return (
    <div className="min-h-screen bg-secondary text-white relative">
      <Navbar />

      <div className="fixed inset-0 -z-10">
        <img
          src={fireBg}
          alt="Sacred forest backdrop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-secondary/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-secondary/70 to-black/85" />
      </div>

      {/* HERO */}
      <section className="pt-28 pb-16 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors mb-10"
            data-testid="link-back"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-serif tracking-wide">Back to Programs</span>
          </Link>

          <div className="grid md:grid-cols-[1.1fr_1fr] gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-serif text-primary text-sm tracking-[0.3em] uppercase mb-4">
                മഹത് യജ്ഞം · 10 Days
              </p>
              <div className="border-l-4 border-primary pl-5 mb-6">
                <h1
                  className="font-serif text-3xl md:text-5xl lg:text-6xl text-white font-bold leading-tight"
                  style={{ textShadow: "0 2px 14px rgba(0,0,0,0.85)" }}
                >
                  ശ്രീമദ് ഭാഗവത<br />സത്രം
                </h1>
              </div>
              <p
                className="text-white/95 text-lg md:text-xl leading-relaxed max-w-xl"
                style={{ textShadow: "0 2px 8px rgba(0,0,0,0.85)" }}
              >
                മാഹാത്മ്യ പാരായണ പ്രഭാഷണത്തോടുകൂടി മുഖ്യ ആചാര്യനോടൊപ്പം എട്ട് ഉപാചാര്യന്മാരാൽ
                നിർവ്വഹിക്കപ്പെടുന്ന പത്ത് ദിവസത്തെ മഹത് യജ്ഞം.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="h-px w-16 bg-primary" />
                <div className="w-2 h-2 rotate-45 bg-primary" />
                <div className="h-px w-16 bg-primary/60" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/40 via-accent/30 to-primary/40 rounded-2xl blur-2xl opacity-70" />
              <div className="relative overflow-hidden rounded-2xl border-2 border-primary/60 shadow-2xl">
                <img
                  src={sukadevaImg}
                  alt="Sukadeva Goswami narrating Bhagavatam"
                  className="w-full h-auto block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 via-transparent to-transparent pointer-events-none" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-primary/70 rounded-br-2xl pointer-events-none" />
              <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-primary/70 rounded-tl-2xl pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-12 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative bg-black/55 backdrop-blur-md border border-primary/40 rounded-xl p-6 md:p-7 shadow-xl hover:border-primary/80 transition-colors"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
                <p className="font-serif text-primary text-xs tracking-[0.3em] uppercase mb-2">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-serif text-xl md:text-2xl text-white font-bold mb-3">
                  {h.title}
                </h3>
                <div className="h-px w-12 bg-primary/60 mb-3" />
                <p className="text-white/85 text-base leading-relaxed">{h.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SCHEDULE */}
      <section className="py-12 pb-24 relative z-10">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="relative bg-black/55 backdrop-blur-md border border-primary/40 rounded-2xl p-8 md:p-10 shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />

            <div className="text-center mb-8">
              <p className="font-serif text-primary text-xs tracking-[0.3em] uppercase mb-2">
                Daily Schedule
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-white font-bold">ദിനചര്യ</h2>
              <div className="flex justify-center items-center gap-2 mt-4">
                <div className="h-px w-10 bg-primary/60" />
                <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                <div className="h-px w-10 bg-primary/60" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              {schedule.map((row, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="group relative bg-secondary/40 border border-primary/30 rounded-lg p-5 hover:border-primary/70 hover:bg-secondary/60 transition-all"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary rounded-l-lg" />
                  <div className="font-serif text-primary text-sm md:text-base font-semibold mb-1 tracking-wide">
                    {row.time}
                  </div>
                  <div className="text-white/90 text-base md:text-lg leading-relaxed">
                    {row.item}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
