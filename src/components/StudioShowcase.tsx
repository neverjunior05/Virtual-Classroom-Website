import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { CLASSROOM_MODES, IMAGES } from '../data/classroomData';
import { SafeImage } from './SafeImage';
import { WaveLab } from './WaveLab';
import { WhiteboardCanvas } from './WhiteboardCanvas';

interface StudioShowcaseProps {
  onEnterClassroom: (initialTab?: 'stage' | 'whiteboard' | 'lab') => void;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function StudioShowcase({ onEnterClassroom }: StudioShowcaseProps) {
  const [activeId, setActiveId] = useState<'seminar' | 'whiteboard' | 'simulation' | 'archive'>('seminar');
  const [previewVote, setPreviewVote] = useState<string | null>(null);

  const activeMode = CLASSROOM_MODES.find((m) => m.id === activeId) ?? CLASSROOM_MODES[0];

  const previewOptions = [
    { id: 'a', label: '0° — in phase constructive peak', base: 5 },
    { id: 'b', label: '90° — quarter cycle offset', base: 3 },
    { id: 'c', label: '180° — full anti-phase cancellation', base: 11 },
  ];

  const totalVotes =
    previewOptions.reduce((sum, opt) => sum + opt.base, 0) + (previewVote ? 1 : 0);

  return (
    <section
      id="studio"
      className="bg-[#0E131F] text-white py-20 md:py-28 border-y border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_EXPO }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#60A5FA] mb-3">
              Inside the Virtual Room
            </p>
            <h2
              className="font-display font-semibold tracking-tight leading-[1.1]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              One calm workspace for lecture, drawing, and experiment.
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              onEnterClassroom(
                activeId === 'whiteboard'
                  ? 'whiteboard'
                  : activeId === 'simulation'
                  ? 'lab'
                  : 'stage'
              )
            }
            className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open full studio view</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Interactive Mode Switcher with shared layoutId indicator */}
        <div
          className="flex overflow-x-auto gap-1 border-b border-white/12 mb-10 pb-0"
          role="tablist"
          aria-label="Classroom studio modes"
        >
          {CLASSROOM_MODES.map((mode) => {
            const isActive = mode.id === activeId;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(mode.id)}
                className={`relative px-5 py-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white/85'
                }`}
              >
                <span className="font-mono text-xs mr-2 opacity-65 tabular-nums">
                  {mode.index}.
                </span>
                <span>{mode.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="studio-active-tab-line"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#60A5FA]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Animated Stage Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMode.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: EASE_EXPO }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            {/* Copy & Outcomes Column */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-white mb-4 leading-snug">
                  {activeMode.title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-white/75 mb-7">
                  {activeMode.description}
                </p>
                <ul className="space-y-3.5 text-sm text-white/85">
                  {activeMode.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#60A5FA] mt-0.5 shrink-0" strokeWidth={2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/12">
                <button
                  type="button"
                  onClick={() =>
                    onEnterClassroom(
                      activeId === 'whiteboard'
                        ? 'whiteboard'
                        : activeId === 'simulation'
                        ? 'lab'
                        : 'stage'
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0E131F] bg-white hover:bg-[#E2E8F0] active:scale-[0.98] rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Try {activeMode.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Interactive Stage Preview Column */}
            <div className="lg:col-span-8">
              {activeMode.id === 'seminar' && (
                <div className="rounded-xl overflow-hidden border border-white/12 bg-[#141B2B]">
                  <div className="grid grid-cols-1 sm:grid-cols-12">
                    <div className="sm:col-span-8 relative aspect-[4/3] sm:aspect-auto sm:min-h-[380px]">
                      <SafeImage
                        src={IMAGES.instructorSeminar}
                        alt="Professor Claire Lindholm speaking during a live online seminar"
                        className="w-full h-full object-cover object-top"
                        fallbackTitle="Dr. Claire Lindholm — Live Seminar"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E131F]/80 to-transparent"
                      />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                        <span className="font-medium">Dr. Claire Lindholm · Instructor</span>
                        <span className="font-mono text-white/80">Speaker Focus</span>
                      </div>
                    </div>

                    <div className="sm:col-span-4 p-4 flex flex-col justify-between gap-4 border-t sm:border-t-0 sm:border-l border-white/10">
                      <div className="space-y-3">
                        <p className="text-xs font-medium text-white/60">Seminar Queue</p>
                        {[
                          { name: 'Prof. Martin Okafor', city: 'London', note: 'Fellow' },
                          { name: 'Amara Mensah', city: 'Accra', note: 'Hand raised' },
                          { name: 'Sora Takahashi', city: 'Kyoto', note: 'Listening' },
                        ].map((person) => (
                          <div
                            key={person.name}
                            className="p-3 rounded-lg bg-white/[0.04] border border-white/8"
                          >
                            <p className="text-sm font-medium text-white">{person.name}</p>
                            <p className="text-xs text-white/60 mt-0.5">
                              {person.city} · {person.note}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div className="pt-3 border-t border-white/10 text-xs text-white/65">
                        16 learners in room · Quiet discussion mode
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeMode.id === 'whiteboard' && (
                <WhiteboardCanvas className="min-h-[410px] text-[#111726]" />
              )}

              {activeMode.id === 'simulation' && (
                <div className="rounded-xl border border-white/12 bg-[#141B2B] p-6">
                  <WaveLab theme="dark" compact />
                </div>
              )}

              {activeMode.id === 'archive' && (
                <div className="rounded-xl border border-white/12 bg-[#141B2B] p-6 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10 mb-6">
                    <div>
                      <p className="text-xs font-medium text-[#60A5FA] mb-1">
                        Interactive Concept Check
                      </p>
                      <h4 className="font-display text-lg font-semibold text-white">
                        Which phase offset produces complete destructive cancellation?
                      </h4>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-white/60">
                      {totalVotes} responses
                    </span>
                  </div>

                  <div className="space-y-3">
                    {previewOptions.map((opt) => {
                      const votes = opt.base + (previewVote === opt.id ? 1 : 0);
                      const pct = Math.round((votes / totalVotes) * 100);
                      const isSelected = previewVote === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPreviewVote(opt.id)}
                          className={`relative w-full text-left p-4 rounded-lg border overflow-hidden transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-[#60A5FA] bg-[#60A5FA]/10'
                              : 'border-white/12 hover:border-white/25 bg-white/[0.02]'
                          }`}
                        >
                          <motion.div
                            initial={false}
                            animate={{ scaleX: pct / 100 }}
                            transition={{ duration: 0.45, ease: EASE_EXPO }}
                            style={{ transformOrigin: 'left' }}
                            className="absolute inset-0 bg-white/[0.07] pointer-events-none"
                          />
                          <div className="relative flex items-center justify-between gap-4 text-sm">
                            <span className="font-medium text-white">
                              {opt.label}
                              {isSelected && (
                                <span className="ml-2 text-xs text-[#60A5FA]">Selected</span>
                              )}
                            </span>
                            <span className="font-mono tabular-nums text-white/80">
                              {pct}%
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
