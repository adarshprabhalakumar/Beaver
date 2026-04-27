import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import fireBg from "@assets/ChatGPT_Image_Apr_26,_2026,_11_12_14_AM_(1)_1777214040105.png";
import krishnaImg from "@assets/image_1777305148763.png";
import assemblyImg from "@assets/image_1777305164114.png";
import altarImg from "@assets/image_1777305176939.png";

const sections = [
  {
    title: "പ്രശ്‌നോത്തരി",
    body: "അനേകം ശാസ്ത്രങ്ങൾ കൈകാര്യം ചെയ്യുന്ന ഉല്ലേഖനത്തിൽ നിന്നും സംശയനിവാരണത്തിനായി സപ്‌താഹവേദിയിൽ ശ്രോതാക്കൾക്ക് ചോദ്യങ്ങൾ ചോദിക്കാവുന്നതാണ്.",
    image: assemblyImg,
    imageAlt: "Devotees gathered for Saptaham discourse",
    reverse: false
  },
  {
    title: "ശ്രീകൃഷ്ണ ഭജനാമൃതം",
    body: "ലോകമെങ്ങാടും കീർത്തൻ, ഭജന എന്നു പറയുമ്പോൾ ആദ്യം മനസ്സിൽ വരുന്നത് ഹരേകൃഷ്ണ പ്രസ്ഥാനമാണ്. അതുകൊണ്ടു തന്നെ ഈ പ്രസ്ഥാനത്തെ അടയാളപ്പെടുത്തുന്നത് സങ്കീർത്തനം പ്രസ്ഥാനം എന്ന പേരിലാണ്. സപ്‌താഹ വേദിയിൽ വൃന്ദാവനത്തിൽ മാത്രം കേൾക്കപ്പെടുന്ന കൃഷ്ണ ഭജനകളും, കൂടാതെ നമ്മുടെ നാടൻ കീർത്തനങ്ങളോടുകൂടി ആവുമ്പോൾ കേൾക്കുന്നവർക്ക് അതൊരു ഭജന സദ്യ തന്നെ ആയിരിക്കും.",
    image: krishnaImg,
    imageAlt: "Lord Krishna playing flute with cows",
    reverse: true
  },
  {
    title: "ദൃശ്യാവിഷ്‌കരണം",
    body: "ദൃശ്യാവിഷ്‌കരണത്തോടുകൂടി ഭാഗവത കഥാ ശ്രവിക്കുമ്പോൾ കുട്ടികൾക്കും, മുതിർന്നവർക്കും ഉല്ലസിതവും രസകരവുമായി കഥ ആസ്വദിക്കുവാൻ സാധിക്കും.",
    image: altarImg,
    imageAlt: "Temple altar with sacred deities and devotees",
    reverse: false
  }
];

const schedule = [
  { time: "എല്ലാ ദിവസവും", item: "പാരായണം (മൂലഭാഗവതം) — 5 മണിക്കൂർ" },
  { time: "പ്രഭാഷണം", item: "6 മണിക്കൂർ" },
  { time: "ഉച്ചക്ക് 1.30 – 2.30", item: "ഭാഗവതാമൃതം" },
  { time: "ഉച്ചക്ക് 2.30 – 4.30", item: "ഭാഗവത പ്രശ്‌നോത്തരി" },
  { time: "രാത്രി 7.00", item: "ദൃശ്യാവിഷ്‌കരണത്തോടുകൂടി കഥാ പ്രഭാഷണം" },
  { time: "രാത്രി 9.00", item: "കുട്ടികളുടെ ഹൃദയം കവരുന്ന ഉണ്ണിക്കണ്ണന്റെ അനിമേറ്റഡ് സിനിമാപ്രദർശനം" }
];

export default function BhagavataSaptaham() {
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

          <div className="grid md:grid-cols-[1fr_1.1fr] gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-serif text-primary text-sm tracking-[0.3em] uppercase mb-4">
                ജ്ഞാനയജ്ഞം · 8 Days
              </p>
              <div className="border-l-4 border-primary pl-5 mb-6">
                <h1
                  className="font-serif text-3xl md:text-5xl lg:text-6xl text-white font-bold leading-tight"
                  style={{ textShadow: "0 2px 14px rgba(0,0,0,0.85)" }}
                >
                  ശ്രീമദ് ഭാഗവത<br />സപ്‌താഹം
                </h1>
              </div>
              <p
                className="text-white/95 text-lg md:text-xl leading-relaxed max-w-xl"
                style={{ textShadow: "0 2px 8px rgba(0,0,0,0.85)" }}
              >
                മാഹാത്മ്യ പാരായണ പ്രഭാഷണത്തോടുകൂടി ആരംഭിക്കുന്ന ഏട്ട് ദിവസത്തെ ജ്ഞാനയജ്ഞം.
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
                  src={krishnaImg}
                  alt="Lord Krishna playing flute"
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

      {/* SCHEDULE */}
      <section className="py-12 relative z-10">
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
                  transition={{ duration: 0.5, delay: i * 0.08 }}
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

      {/* CONTENT SECTIONS */}
      <section className="py-12 pb-24 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl space-y-20">
          {sections.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.05 }}
              className={`grid md:grid-cols-2 gap-10 items-center ${
                s.reverse ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <motion.div
                initial={{ opacity: 0, x: s.reverse ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative group"
              >
                <div className="absolute -inset-3 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/30 rounded-xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-700" />
                <div className="relative overflow-hidden rounded-xl border-2 border-primary/50 shadow-2xl aspect-[4/3]">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: s.reverse ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-serif text-primary text-xs tracking-[0.3em] uppercase mb-3">
                  {String(i + 1).padStart(2, "0")} · Section
                </p>
                <h3
                  className="font-serif text-3xl md:text-4xl text-white font-bold mb-4"
                  style={{ textShadow: "0 2px 10px rgba(0,0,0,0.85)" }}
                >
                  {s.title}
                </h3>
                <div className="h-px w-20 bg-primary mb-5" />
                <p
                  className="text-white/90 text-base md:text-lg leading-relaxed"
                  style={{ textShadow: "0 1px 4px rgba(0,0,0,0.6)" }}
                >
                  {s.body}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
