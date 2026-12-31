import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StudioShowcase } from './components/StudioShowcase';
import { CourseCatalog } from './components/CourseCatalog';
import { ScheduleAndContact } from './components/ScheduleAndContact';
import { OutcomesSection } from './components/OutcomesSection';
import { Footer } from './components/Footer';
import { LiveClassroom } from './components/LiveClassroom';

const ENROLLED_KEY = 'cadence_enrolled_courses';
const RESERVED_KEY = 'cadence_reserved_sessions';

export default function App() {
  const [classroomOpen, setClassroomOpen] = useState(false);
  const [activeCourseId, setActiveCourseId] = useState('arch-204');
  const [initialRoomView, setInitialRoomView] = useState<'stage' | 'whiteboard' | 'lab'>('stage');

  const [enrolledIds, setEnrolledIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(ENROLLED_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['arch-204'];
    } catch {
      return ['arch-204'];
    }
  });

  const [reservedSessionIds, setReservedSessionIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RESERVED_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(ENROLLED_KEY, JSON.stringify(enrolledIds));
    } catch {
      // Ignore storage errors
    }
  }, [enrolledIds]);

  useEffect(() => {
    try {
      localStorage.setItem(RESERVED_KEY, JSON.stringify(reservedSessionIds));
    } catch {
      // Ignore storage errors
    }
  }, [reservedSessionIds]);

  const handleToggleEnroll = (courseId: string) => {
    setEnrolledIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  const handleToggleReserve = (sessionId: string) => {
    setReservedSessionIds((prev) =>
      prev.includes(sessionId)
        ? prev.filter((id) => id !== sessionId)
        : [...prev, sessionId]
    );
  };

  const openClassroom = (
    courseId = activeCourseId,
    view: 'stage' | 'whiteboard' | 'lab' = 'stage'
  ) => {
    setActiveCourseId(courseId);
    setInitialRoomView(view);
    setClassroomOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-[#111726]">
        <Navbar onEnterClassroom={() => openClassroom('arch-204', 'stage')} />

        <main className="flex-1">
          <HeroSection onEnterClassroom={() => openClassroom('arch-204', 'stage')} />

          <StudioShowcase
            onEnterClassroom={(view = 'stage') => openClassroom('phys-112', view)}
          />

          <CourseCatalog
            enrolledIds={enrolledIds}
            onToggleEnroll={handleToggleEnroll}
            onLaunchCourse={(id) => openClassroom(id, 'stage')}
          />

          <ScheduleAndContact
            reservedSessionIds={reservedSessionIds}
            onToggleReserve={handleToggleReserve}
          />

          <OutcomesSection />
        </main>

        <Footer onEnterClassroom={() => openClassroom('arch-204', 'stage')} />

        <AnimatePresence>
          {classroomOpen && (
            <LiveClassroom
              courseId={activeCourseId}
              initialView={initialRoomView}
              onExit={() => setClassroomOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
