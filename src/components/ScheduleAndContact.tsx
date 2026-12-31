import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { WEEKLY_SCHEDULE } from '../data/classroomData';

interface ScheduleAndContactProps {
  reservedSessionIds: string[];
  onToggleReserve: (sessionId: string) => void;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ScheduleAndContact({
  reservedSessionIds,
  onToggleReserve,
}: ScheduleAndContactProps) {
  const [dayFilter, setDayFilter] = useState<'All' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday'>('All');

  // Inquiry form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Spatial Systems & Daylight Drafting');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const days = ['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const;

  const filteredSessions =
    dayFilter === 'All'
      ? WEEKLY_SCHEDULE
      : WEEKLY_SCHEDULE.filter((s) => s.day === dayFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="schedule" className="py-20 md:py-28 bg-white border-t border-[#E0E5EC]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Weekly Timetable Column */}
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-[#1D4ED8] mb-3">
              Live Session Timetable
            </p>
            <h2
              className="font-display font-semibold tracking-tight text-[#111726] leading-[1.1] mb-6"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
            >
              Reserve a seat in this week’s open rooms.
            </h2>

            {/* Day Filter Bar */}
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F4F8] rounded-lg w-fit mb-6"
              role="tablist"
              aria-label="Filter schedule by day"
            >
              {days.map((day) => {
                const isActive = dayFilter === day;
                return (
                  <button
                    key={day}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setDayFilter(day)}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-[#111726]' : 'text-[#525B6B] hover:text-[#111726]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="schedule-day-active"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 bg-white rounded-md shadow-xs"
                      />
                    )}
                    <span className="relative z-10">
                      {day === 'All' ? 'All Days' : day.slice(0, 3)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Clean Hairline Timetable Rows */}
            <div className="border-t border-[#E0E5EC] divide-y divide-[#E0E5EC]">
              {filteredSessions.map((session, idx) => {
                const isReserved = reservedSessionIds.includes(session.id);
                const taken = session.seatsTaken + (isReserved ? 1 : 0);
                const remaining = Math.max(0, session.seatsTotal - taken);
                return (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: idx * 0.04, ease: EASE_EXPO }}
                    className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                      <div className="w-36 shrink-0">
                        <p className="text-sm font-medium text-[#111726]">
                          {session.day}
                        </p>
                        <p className="text-xs font-mono text-[#525B6B] tabular-nums">
                          {session.time} · {session.duration}
                        </p>
                      </div>

                      <div>
                        <p className="font-medium text-[#111726] text-[15px]">
                          {session.courseTitle}
                        </p>
                        <p className="text-xs text-[#525B6B] mt-0.5 tabular-nums">
                          {session.instructor} · {session.format} · {remaining} seats open
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleReserve(session.id)}
                      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isReserved
                          ? 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] hover:bg-[#D1FAE5]'
                          : 'bg-[#F1F4F8] text-[#111726] hover:bg-[#1D4ED8] hover:text-white'
                      }`}
                    >
                      {isReserved && <Check className="w-3.5 h-3.5" />}
                      <span>{isReserved ? 'Seat Reserved' : 'Reserve Seat'}</span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Minimalist Admissions / Syllabus Request Form */}
          <div className="lg:col-span-4 bg-[#F6F7F9] border border-[#E0E5EC] rounded-xl p-6 md:p-7">
            <h3 className="font-display text-xl font-semibold text-[#111726] mb-2">
              Request a cohort syllabus
            </h3>
            <p className="text-sm text-[#525B6B] leading-relaxed mb-6">
              Receive the full weekly reading packet, timezone calendar, and guest pass link.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-5 rounded-lg bg-white border border-[#E0E5EC] text-sm"
              >
                <div className="flex items-center gap-2 font-medium text-[#065F46] mb-2">
                  <Check className="w-4 h-4" />
                  <span>Request received</span>
                </div>
                <p className="text-[#525B6B] leading-relaxed mb-4">
                  Thank you, {name}. We have prepared the syllabus overview for{' '}
                  <span className="font-medium text-[#111726]">{interest}</span> and
                  saved your preference for {email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                  }}
                  className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                >
                  Submit another request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium text-[#111726] mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Amara Mensah"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4DBE5] rounded-md text-[#111726] placeholder:text-[#8A94A6] focus:border-[#1D4ED8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium text-[#111726] mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="amara@university.edu"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4DBE5] rounded-md text-[#111726] placeholder:text-[#8A94A6] focus:border-[#1D4ED8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-course"
                    className="block text-xs font-medium text-[#111726] mb-1.5"
                  >
                    Course of interest
                  </label>
                  <select
                    id="inquiry-course"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4DBE5] rounded-md text-[#111726] focus:border-[#1D4ED8]"
                  >
                    <option>Spatial Systems &amp; Daylight Drafting</option>
                    <option>Wave Optics &amp; Harmonic Motion</option>
                    <option>Linear Algebra Through Geometry</option>
                    <option>Interactive Interfaces &amp; Motion Systems</option>
                  </select>
                </div>

                {error && (
                  <p className="text-xs font-medium text-[#DC2626]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.98] rounded-md transition-all cursor-pointer"
                >
                  Send Syllabus Packet
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
