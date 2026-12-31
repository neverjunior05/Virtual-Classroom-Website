import { motion, useScroll, useSpring } from 'framer-motion';

interface NavbarProps {
  onEnterClassroom: () => void;
}

export function Navbar({ onEnterClassroom }: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const navLinks = [
    { label: 'Studio', href: '#studio' },
    { label: 'Classes', href: '#classes' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Outcomes', href: '#outcomes' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F6F7F9]/90 backdrop-blur-md border-b border-[#E0E5EC]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#111726] whitespace-nowrap shrink-0"
        >
          Cadence
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#525B6B]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#111726] transition-colors whitespace-nowrap shrink-0 group"
            >
              {link.label}
              <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#1D4ED8] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out" />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onEnterClassroom}
            className="px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enter Classroom
          </button>
        </div>
      </div>

      {/* Subtle scroll-linked reading progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="h-[2px] bg-[#1D4ED8] origin-left"
      />
    </header>
  );
}
