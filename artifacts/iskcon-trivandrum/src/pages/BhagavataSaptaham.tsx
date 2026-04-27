import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import fireBg from "@assets/ChatGPT_Image_Apr_26,_2026,_11_12_14_AM_(1)_1777214040105.png";

const sections = [
  {
    title: "പ്രശ്‌നോത്തരി",
    body: "അനേകം ശാസ്ത്രങ്ങൾ കൈകാര്യം ചെയ്യുന്ന ഉല്ലേഖനത്തിൽ നിന്നും സംശയനിവാരണത്തിനായി സപ്‌താഹവേദിയിൽ ശ്രോതാക്കൾക്ക് ചോദ്യങ്ങൾ ചോദിക്കാവുന്നതാണ്."
  },
  {
    title: "ശ്രീകൃഷ്ണ ഭജനാമൃതം",
    body: "ലോകമെങ്ങാടും കീർത്തൻ, ഭജന എന്നു പറയുമ്പോൾ ആദ്യം മനസ്സിൽ വരുന്നത് ഹരേകൃഷ്ണ പ്രസ്ഥാനമാണ്. അതുകൊണ്ടു തന്നെ ഈ പ്രസ്ഥാനത്തെ അടയാളപ്പെടുത്തുന്നത് സങ്കീർത്തനം പ്രസ്ഥാനം എന്ന പേരിലാണ്. സപ്‌താഹ വേദിയിൽ വൃന്ദാവനത്തിൽ മാത്രം കേൾക്കപ്പെടുന്ന കൃഷ്ണ ഭജനകളും, കൂടാതെ നമ്മുടെ നാടൻ കീർത്തനങ്ങളോടുകൂടി ആവുമ്പോൾ കേൾക്കുന്നവർക്ക് അതൊരു ഭജന സദ്യ തന്നെ ആയിരിക്കും."
  },
  {
    title: "ദൃശ്യാവിഷ്‌കരണം",
    body: "ദൃശ്യാവിഷ്‌കരണത്തോടുകൂടി ഭാഗവത കഥാ ശ്രവിക്കുമ്പോൾ കുട്ടികൾക്കും, മുതിർന്നവർക്കും ഉല്ലസിതവും രസകരവുമായി കഥ ആസ്വദിക്കുവാൻ സാധിക്കും."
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
        <div className="absolute inset-0 bg-secondary/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-secondary/60 to-black/80" />
      </div>

      <section className="pt-32 pb-20 relative z-10">
        <div className="container mx-auto px-6 max-w-4xl">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors mb-8"
            data-testid="link-back"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-serif tracking-wide">Back to Programs</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-14"
          >
            <div className="inline-block border-2 border-primary/60 bg-black/50 backdrop-blur-md px-10 py-6 rounded-md shadow-2xl">
              <h1
                className="font-serif text-3xl md:text-5xl text-white font-bold"
                style={{ textShadow: "0 2px 12px rgba(0,0,0,0.85)" }}
              >
                ശ്രീമദ് ഭാഗവത സപ്‌താഹം
              </h1>
            </div>
            <p
              className="mt-8 text-white/95 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.85)" }}
            >
              മാഹാത്മ്യ പാരായണ പ്രഭാഷണത്തോടുകൂടി ആരംഭിക്കുന്ന ഏട്ട് ദിവസത്തെ ജ്ഞാനയജ്ഞം.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-black/55 backdrop-blur-md border border-primary/40 rounded-xl p-6 md:p-8 mb-10 shadow-2xl"
          >
            <h2 className="font-serif text-2xl md:text-3xl text-primary font-bold mb-6 text-center">
              ദിനചര്യ
            </h2>
            <div className="h-px w-24 bg-primary/60 mx-auto mb-6" />
            <div className="space-y-4">
              {schedule.map((row, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-6 pb-3 border-b border-primary/20 last:border-b-0"
                >
                  <div className="font-serif text-primary text-base md:text-lg font-semibold">
                    {row.time}
                  </div>
                  <div className="text-white/90 text-base md:text-lg leading-relaxed">
                    {row.item}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-8">
            {sections.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-black/55 backdrop-blur-md border border-primary/40 rounded-xl p-6 md:p-8 shadow-xl"
              >
                <h3 className="font-serif text-2xl md:text-3xl text-primary font-bold mb-4">
                  {s.title}
                </h3>
                <div className="h-px w-16 bg-primary/60 mb-4" />
                <p className="text-white/90 text-base md:text-lg leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
