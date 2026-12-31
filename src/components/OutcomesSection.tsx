import { motion } from 'framer-motion';
import { IMAGES, TESTIMONIALS } from '../data/classroomData';
import { SafeImage } from './SafeImage';

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function OutcomesSection() {
  return (
    <section id="outcomes" className="py-20 md:py-28 bg-[#F6F7F9] border-t border-[#E0E5EC]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_EXPO }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-[#1D4ED8] mb-3">
              Faculty &amp; Cohort Outcomes
            </p>
            <h2
              className="font-display font-semibold tracking-tight text-[#111726] leading-[1.1] mb-5"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
            >
              Built for sustained attention across time zones.
            </h2>
            <p className="text-[15px] leading-[1.65] text-[#525B6B]">
              By replacing noisy conference grids with one structured desk, learners spend
              less energy toggling tabs and more energy sketching, questioning, and revising
              their work alongside peers.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EASE_EXPO }}
            className="lg:col-span-7 aspect-[16/10] rounded-xl overflow-hidden border border-[#E0E5EC] bg-[#E9EDF3]"
          >
            <SafeImage
              src={IMAGES.studentCollaboration}
              alt="Two university students collaborating over diagrams and a laptop at a sunlit birch table"
              className="w-full h-full object-cover object-center"
              fallbackTitle="Cohort Collaboration"
            />
          </motion.div>
        </div>

        {/* Attributable Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-[#E0E5EC]">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.author}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE_EXPO }}
              className="bg-white rounded-xl border border-[#E0E5EC] p-7 md:p-8 flex flex-col justify-between"
            >
              <p className="text-[16px] leading-[1.68] text-[#111726] mb-6">
                “{item.quote}”
              </p>
              <footer className="pt-5 border-t border-[#ECEFF3] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-semibold text-[#111726] block text-sm">
                    {item.author}
                  </span>
                  <span className="text-[#525B6B]">
                    {item.role} · {item.institution}
                  </span>
                </div>
                <span className="font-medium text-[#1D4ED8] sm:text-right">
                  {item.outcome}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
