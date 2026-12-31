interface FooterProps {
  onEnterClassroom: () => void;
}

export function Footer({ onEnterClassroom }: FooterProps) {
  return (
    <footer className="bg-[#0E131F] text-white/75 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-display text-xl font-bold text-white tracking-tight mb-1.5">
            Cadence
          </p>
          <p className="text-sm text-white/60 max-w-sm">
            Live cohort seminars, shared whiteboards, and interactive concept labs for modern
            learning studios.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm">
          <a href="#studio" className="hover:text-white transition-colors whitespace-nowrap">
            Studio
          </a>
          <a href="#classes" className="hover:text-white transition-colors whitespace-nowrap">
            Classes
          </a>
          <a href="#schedule" className="hover:text-white transition-colors whitespace-nowrap">
            Schedule
          </a>
          <a href="#outcomes" className="hover:text-white transition-colors whitespace-nowrap">
            Outcomes
          </a>
          <button
            type="button"
            onClick={onEnterClassroom}
            className="text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Enter Classroom
          </button>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
          <span>© 2026 Cadence Virtual Classroom</span>
          <span>hello@cadence-classroom.edu</span>
        </div>
      </div>
    </footer>
  );
}
