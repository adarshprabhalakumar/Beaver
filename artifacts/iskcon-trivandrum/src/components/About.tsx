import { motion } from "framer-motion";
import monkPortrait from "@assets/image_1777212559961.png";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative mandala-like faint background element */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-[0.03]">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.5" fill="none" />
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5" fill="none" />
          <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.5" fill="none" />
          <path d="M50 10 L50 90 M10 50 L90 50 M22 22 L78 78 M22 78 L78 22" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-primary" />
              <h2 className="font-serif text-3xl md:text-4xl text-secondary">Manohar Gaura Das</h2>
            </div>

            <div className="space-y-6 text-secondary/80 leading-relaxed text-lg">
              <p>
                Manohar Gaura Das is an expert Bhāgavatam speaker, a Life Coach, Motivational Speaker and Corporate Trainer. His speciality is in explaining even the most complex philosophy in the most understandable way.
              </p>
              <p>
                He is the secretary of ISKCON Trivandrum – Pallichal, Kerala and in-charge of the ISKCON centre at Kudappanakunnu, Trivandrum. A disciple of H.H. Jayapataka Swami Maharaj, he has been serving ISKCON for over 20 years. He holds a BBA in Marketing and an MBA in Marketing with a specialization in Leadership and Training Development.
              </p>
              <p>
                Over the years, he has conducted many programs like Bhāgavata Saptāham, Bhagavad Gītā discourses &amp; workshops, corporate training programs in companies like HLL, and workshops such as "I – Engineering" in engineering colleges, helping people achieve success — both material and spiritual.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-[450px] shrink-0"
          >
            <div className="relative p-4">
              {/* Ornamental frame */}
              <div className="absolute inset-0 border border-primary/30 rounded-t-full rounded-b-md" />
              <div className="absolute inset-2 border border-primary/10 rounded-t-full rounded-b-md" />
              <div className="aspect-[3/4] overflow-hidden rounded-t-full rounded-b-sm bg-muted/30">
                <img
                  src={monkPortrait}
                  alt="Manohar Gaura Das"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Videos Section */}
        <div className="mt-32">
          <div className="text-center mb-12">
            <h3 className="font-serif text-2xl md:text-3xl text-secondary mb-4">Latest Discourses</h3>
            <div className="flex justify-center items-center gap-2">
              <div className="h-px w-8 bg-primary/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
              <div className="h-px w-8 bg-primary/40" />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card p-4 rounded-xl border border-border shadow-sm"
            >
              <h4 className="font-serif text-xl text-secondary mb-4">Daily Lecture</h4>
              <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/RVNk5rHp71o" 
                  title="Daily Lecture" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-card p-4 rounded-xl border border-border shadow-sm"
            >
              <h4 className="font-serif text-xl text-secondary mb-4">Bhagavatam Discourse</h4>
              <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/jJ4mAVg11Rg" 
                  title="Bhagavatam Discourse" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
