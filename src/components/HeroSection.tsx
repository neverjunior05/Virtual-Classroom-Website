import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { IMAGES, PROOF_METRICS } from '../data/classroomData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onEnterClassroom: () => void;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({ onEnterClassroom }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-24"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Balanced 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_EXPO }}
              className="text-sm font-medium text-[#1D4ED8] mb-5"
            >
              Spring 2027 Cohorts · Enrollment Open
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_EXPO }}
              className="font-display font-semibold tracking-tight text-[#111726] leading-[1.06] mb-6"
              style={{ fontSize: 'clamp(2.35rem, 4.1vw, 3.65rem)' }}
            >
              Live seminars built for shared thinking.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_EXPO }}
              className="text-base md:text-[17px] leading-[1.65] text-[#525B6B] max-w-[46ch] mb-8"
            >
              Cadence pairs small-group faculty lectures with an interactive drafting
              whiteboard, real-time concept labs, and persistent course notes inside one
              calm browser room.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE_EXPO }}
              className="flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={onEnterClassroom}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Enter Live Classroom</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
              </button>

              <a
                href="#classes"
                className="text-sm font-medium text-[#111726] hover:text-[#1D4ED8] transition-colors underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#1D4ED8] whitespace-nowrap shrink-0"
              >
                Browse 2027 courses
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-7 flex">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.14, ease: EASE_EXPO }}
              className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[430px] rounded-xl overflow-hidden border border-[#E0E5EC] bg-[#E9EDF3]"
            >
              <motion.div
                style={{ y: mediaY, scale: mediaScale }}
                className="w-full h-full will-change-transform"
              >
                <SafeImage
                  src={IMAGES.heroStudio}
                  alt="Instructor leading a live virtual seminar from a sunlit architectural desk"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle="Cadence Live Seminar Studio"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0E131F]/70 via-[#0E131F]/25 to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-3 text-white text-xs">
                <span className="font-medium tracking-wide">
                  ARCH 204 · Spatial Systems &amp; Daylight Drafting
                </span>
                <span className="font-mono tabular-nums text-white/90">
                  16 seats · Mon &amp; Thu · 09:30 UTC
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-[#E0E5EC] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {PROOF_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 + idx * 0.07, ease: EASE_EXPO }}
            >
              <p className="font-display text-3xl md:text-[34px] font-semibold tracking-tight text-[#111726] tabular-nums leading-none mb-2">
                {metric.value}
              </p>
              <p className="text-sm font-medium text-[#111726] mb-1">
                {metric.label}
              </p>
              <p className="text-xs text-[#525B6B]">
                {metric.context}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
