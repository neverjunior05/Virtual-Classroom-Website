import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import { COURSES, CourseItem, SubjectCategory } from '../data/classroomData';
import { SafeImage } from './SafeImage';

interface CourseCatalogProps {
  enrolledIds: string[];
  onToggleEnroll: (courseId: string) => void;
  onLaunchCourse: (courseId: string) => void;
}

const CATEGORIES: SubjectCategory[] = [
  'All',
  'Design',
  'Physics',
  'Mathematics',
  'Computer Science',
];

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CourseCatalog({
  enrolledIds,
  onToggleEnroll,
  onLaunchCourse,
}: CourseCatalogProps) {
  const [filter, setFilter] = useState<SubjectCategory>('All');
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  const visibleCourses =
    filter === 'All' ? COURSES : COURSES.filter((c) => c.subject === filter);

  return (
    <section id="classes" className="py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Header + Interactive Filter Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1D4ED8] mb-3">
              Spring 2027 Curriculum
            </p>
            <h2
              className="font-display font-semibold tracking-tight text-[#111726] leading-[1.1]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)' }}
            >
              Small-cohort classes taught live every week.
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#ECEFF3] rounded-lg w-fit"
            role="tablist"
            aria-label="Filter courses by subject"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#111726]' : 'text-[#525B6B] hover:text-[#111726]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="course-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 bg-white rounded-md shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Course Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {visibleCourses.map((course) => {
              const isEnrolled = enrolledIds.includes(course.id);
              return (
                <motion.article
                  key={course.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: EASE_EXPO }}
                  className="group bg-white rounded-xl border border-[#E0E5EC] overflow-hidden flex flex-col hover:border-[#C5CEDB] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="block w-full aspect-[16/10] overflow-hidden bg-[#ECEFF3] text-left cursor-pointer"
                  >
                    <SafeImage
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      fallbackTitle={course.title}
                    />
                  </button>

                  <div className="p-6 md:p-7 flex flex-col flex-1">
                    {/* Zero-pill inline metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B6B] mb-2.5">
                      <span className="font-mono font-medium text-[#111726]">
                        {course.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{course.subject}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.level}</span>
                      {isEnrolled && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#059669]">Enrolled</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-xl md:text-[22px] font-semibold tracking-tight text-[#111726] leading-snug mb-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedCourse(course)}
                        className="text-left hover:text-[#1D4ED8] transition-colors cursor-pointer"
                      >
                        {course.title}
                      </button>
                    </h3>

                    <p className="text-sm leading-[1.6] text-[#525B6B] mb-6 flex-1">
                      {course.summary}
                    </p>

                    <div className="pt-4 border-t border-[#ECEFF3] flex flex-wrap items-center justify-between gap-4 text-xs">
                      <div className="text-[#525B6B]">
                        <span className="font-medium text-[#111726]">
                          {course.instructor}
                        </span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="tabular-nums">
                          {course.durationWeeks} weeks
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setSelectedCourse(course)}
                          className="font-medium text-[#525B6B] hover:text-[#111726] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          View syllabus
                        </button>
                        <button
                          type="button"
                          onClick={() => onLaunchCourse(course.id)}
                          className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Enter room</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Animated Syllabus Slide-Over Drawer */}
      <AnimatePresence>
        {selectedCourse && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedCourse(null)}
              className="fixed inset-0 z-50 bg-[#0E131F]/45 backdrop-blur-[2px]"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedCourse.title} syllabus`}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-lg bg-white border-l border-[#E0E5EC] shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#E0E5EC]">
                <div>
                  <p className="text-xs font-mono text-[#525B6B] mb-1">
                    {selectedCourse.code} · {selectedCourse.subject} · Starts {selectedCourse.nextStart}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#111726] leading-snug">
                    {selectedCourse.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  aria-label="Close syllabus"
                  className="p-2 rounded-md text-[#525B6B] hover:text-[#111726] hover:bg-[#ECEFF3] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
                <div>
                  <p className="text-sm leading-[1.65] text-[#525B6B]">
                    {selectedCourse.summary}
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#ECEFF3] grid grid-cols-3 gap-4 text-xs">
                    <div>
                      <p className="text-[#525B6B] mb-0.5">Instructor</p>
                      <p className="font-medium text-[#111726]">{selectedCourse.instructor}</p>
                    </div>
                    <div>
                      <p className="text-[#525B6B] mb-0.5">Cadence</p>
                      <p className="font-medium text-[#111726] tabular-nums">
                        {selectedCourse.sessionsPerWeek}× / wk · {selectedCourse.durationWeeks} wks
                      </p>
                    </div>
                    <div>
                      <p className="text-[#525B6B] mb-0.5">Cohort Cap</p>
                      <p className="font-medium text-[#111726] tabular-nums">
                        {selectedCourse.cohortSize} learners
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-[#111726] mb-3">
                    Key Learning Outcomes
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#525B6B]">
                    {selectedCourse.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-[#111726] mb-3">
                    Syllabus Outline
                  </h4>
                  <div className="divide-y divide-[#ECEFF3] border-y border-[#ECEFF3]">
                    {selectedCourse.syllabus.map((row) => (
                      <div
                        key={row.week}
                        className="py-3.5 flex items-baseline justify-between gap-4 text-sm"
                      >
                        <div>
                          <span className="font-mono text-xs text-[#525B6B] block mb-0.5 tabular-nums">
                            {row.week}
                          </span>
                          <span className="font-medium text-[#111726]">{row.topic}</span>
                        </div>
                        <span className="text-xs text-[#525B6B] whitespace-nowrap shrink-0">
                          {row.format}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F6F7F9] border-t border-[#E0E5EC] flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onToggleEnroll(selectedCourse.id)}
                  className={`flex-1 py-2.5 px-4 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    enrolledIds.includes(selectedCourse.id)
                      ? 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] hover:bg-[#D1FAE5]'
                      : 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
                  }`}
                >
                  {enrolledIds.includes(selectedCourse.id)
                    ? 'Enrolled in Cohort'
                    : 'Enroll in Cohort'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = selectedCourse.id;
                    setSelectedCourse(null);
                    onLaunchCourse(id);
                  }}
                  className="py-2.5 px-4 text-sm font-medium text-[#111726] bg-white border border-[#D4DBE5] hover:bg-[#ECEFF3] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Open Room
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
