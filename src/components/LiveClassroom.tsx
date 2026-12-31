import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Camera,
  CameraOff,
  Check,
  Hand,
  LogOut,
  Mic,
  MicOff,
  MonitorUp,
  Send,
  ThumbsUp,
} from 'lucide-react';
import {
  ChatMessage,
  COURSES,
  INITIAL_CHAT,
  INITIAL_PARTICIPANTS,
  INITIAL_POLL_OPTIONS,
  Participant,
  PollOption,
} from '../data/classroomData';
import { SafeImage } from './SafeImage';
import { WaveLab } from './WaveLab';
import { WhiteboardCanvas } from './WhiteboardCanvas';

interface LiveClassroomProps {
  courseId: string;
  initialView?: 'stage' | 'whiteboard' | 'lab';
  onExit: () => void;
}

type StageView = 'stage' | 'whiteboard' | 'lab';
type SideTab = 'chat' | 'poll' | 'notes' | 'people';

interface FloatingReaction {
  id: number;
  label: string;
  xOffset: number;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function LiveClassroom({
  courseId,
  initialView = 'stage',
  onExit,
}: LiveClassroomProps) {
  const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0];

  const [stageView, setStageView] = useState<StageView>(initialView);
  const [sideTab, setSideTab] = useState<SideTab>('chat');

  // Local media & participation controls
  const [micOn, setMicOn] = useState(false);
  const [camOn, setCamOn] = useState(true);
  const [handRaised, setHandRaised] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(1425); // 23:45 in-session demo clock

  // Participants & spotlight
  const [participants, setParticipants] = useState<Participant[]>(INITIAL_PARTICIPANTS);
  const [spotlightId, setSpotlightId] = useState<string>(INITIAL_PARTICIPANTS[0].id);

  // Floating reactions
  const [reactions, setReactions] = useState<FloatingReaction[]>([]);
  const reactionIdRef = useRef(1);

  // Persisted chat
  const chatStorageKey = `cadence_chat_${course.id}`;
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(chatStorageKey);
      return saved ? (JSON.parse(saved) as ChatMessage[]) : INITIAL_CHAT;
    } catch {
      return INITIAL_CHAT;
    }
  });
  const [draftMsg, setDraftMsg] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Persisted poll vote
  const pollStorageKey = `cadence_poll_${course.id}`;
  const [pollOptions] = useState<PollOption[]>(INITIAL_POLL_OPTIONS);
  const [votedOptionId, setVotedOptionId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(pollStorageKey);
    } catch {
      return null;
    }
  });

  // Persisted personal notes
  const notesStorageKey = `cadence_notes_${course.id}`;
  const [notes, setNotes] = useState<string>(() => {
    try {
      return (
        localStorage.getItem(notesStorageKey) ??
        `${course.code} — Session Notes\n\n• Compare constructive (0°) vs anti-phase (180°) interference peaks.\n• Save whiteboard snapshot before closing the room.\n`
      );
    } catch {
      return '';
    }
  });
  const [notesSavedAt, setNotesSavedAt] = useState<string>('Saved locally');

  // Session timer
  useEffect(() => {
    const id = window.setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Persist chat
  useEffect(() => {
    try {
      localStorage.setItem(chatStorageKey, JSON.stringify(messages));
    } catch {
      // Ignore storage quota errors
    }
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatStorageKey]);

  // Persist notes
  useEffect(() => {
    try {
      localStorage.setItem(notesStorageKey, notes);
      const now = new Date();
      setNotesSavedAt(
        `Saved ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
      );
    } catch {
      // Ignore storage errors
    }
  }, [notes, notesStorageKey]);

  // Persist poll vote
  const handleVote = (optionId: string) => {
    setVotedOptionId(optionId);
    try {
      localStorage.setItem(pollStorageKey, optionId);
    } catch {
      // Ignore storage errors
    }
  };

  const formatElapsed = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const triggerReaction = (label: string) => {
    const id = reactionIdRef.current++;
    const xOffset = (Math.random() - 0.5) * 90;
    setReactions((prev) => [...prev, { id, label, xOffset }]);
    window.setTimeout(() => {
      setReactions((prev) => prev.filter((r) => r.id !== id));
    }, 1800);
  };

  const toggleHand = () => {
    const next = !handRaised;
    setHandRaised(next);
    if (next) triggerReaction('Hand Raised');
    setParticipants((prev) =>
      prev.map((p) => (p.id === 'p-3' ? { ...p, handRaised: next } : p))
    );
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftMsg.trim();
    if (!trimmed) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: 'You',
        role: 'Student',
        time: timeStr,
        text: trimmed,
        isSelf: true,
      },
    ]);
    setDraftMsg('');
  };

  const spotlight =
    participants.find((p) => p.id === spotlightId) ?? participants[0];

  const totalVotes =
    pollOptions.reduce((sum, opt) => sum + opt.votes, 0) + (votedOptionId ? 1 : 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 bg-[#0B0F19] text-white flex flex-col overflow-hidden"
    >
      {/* Classroom Header */}
      <header className="h-15 shrink-0 px-4 md:px-6 border-b border-white/10 bg-[#0E131F] flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Overview</span>
          </button>
          <span aria-hidden="true" className="w-px h-4 bg-white/15 shrink-0" />
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {course.title}
            </p>
            <p className="text-[11px] font-mono text-white/55 tabular-nums truncate">
              {course.code} · {course.instructor} · Session {formatElapsed(elapsedSeconds)}
            </p>
          </div>
        </div>

        {/* Center Stage Mode Switcher */}
        <div
          className="hidden md:flex items-center gap-1 p-1 rounded-lg bg-white/[0.06]"
          role="tablist"
          aria-label="Classroom view switcher"
        >
          {(
            [
              { id: 'stage', label: 'Seminar Stage' },
              { id: 'whiteboard', label: 'Whiteboard' },
              { id: 'lab', label: 'Concept Lab' },
            ] as const
          ).map((item) => {
            const active = stageView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStageView(item.id)}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#0E131F]' : 'text-white/70 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="room-stage-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-white rounded-md"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Quit Button */}
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white/80 hover:text-white bg-white/10 hover:bg-white/15 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Leave</span>
        </button>
      </header>

      {/* Mobile Stage Switcher */}
      <div className="md:hidden px-4 py-2 border-b border-white/10 bg-[#0E131F] flex items-center gap-1 overflow-x-auto">
        {(
          [
            { id: 'stage', label: 'Stage' },
            { id: 'whiteboard', label: 'Whiteboard' },
            { id: 'lab', label: 'Concept Lab' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setStageView(item.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
              stageView === item.id
                ? 'bg-white text-[#0E131F]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Split Workspace */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Stage Area */}
        <div className="flex-1 min-h-0 flex flex-col p-4 md:p-5 overflow-hidden relative">
          <div className="flex-1 min-h-0 relative">
            <AnimatePresence mode="wait">
              {stageView === 'stage' && (
                <motion.div
                  key="stage-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: EASE_EXPO }}
                  className="h-full flex flex-col gap-3 min-h-0"
                >
                  {/* Main Spotlight Speaker */}
                  <div className="flex-1 min-h-[240px] relative rounded-xl overflow-hidden border border-white/10 bg-[#141B2B]">
                    {screenSharing ? (
                      <div className="w-full h-full flex flex-col justify-between p-6 md:p-8 bg-[#111827] stage-dot-bg">
                        <div className="flex items-center justify-between text-xs text-white/65">
                          <span className="font-mono">Shared Screen · Lecture Deck 04</span>
                          <button
                            type="button"
                            onClick={() => setScreenSharing(false)}
                            className="text-[#60A5FA] hover:underline cursor-pointer"
                          >
                            Stop sharing
                          </button>
                        </div>
                        <div className="my-auto max-w-xl">
                          <p className="text-xs font-medium text-[#60A5FA] mb-2">
                            {course.code}
                          </p>
                          <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-4">
                            {course.syllabus[1]?.topic ?? course.title}
                          </h2>
                          <p className="text-sm text-white/75 leading-relaxed">
                            Observe how geometric alignment and phase symmetry govern
                            resultant amplitude. Switch to the Whiteboard tab to annotate
                            directly over today’s problem set.
                          </p>
                        </div>
                        <div className="text-xs font-mono text-white/50">
                          Slide 04 of 18 · Press Concept Lab to adjust parameters live
                        </div>
                      </div>
                    ) : spotlight.avatar ? (
                      <SafeImage
                        src={spotlight.avatar}
                        alt={spotlight.name}
                        className="w-full h-full object-cover object-top"
                        fallbackTitle={spotlight.name}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center stage-dot-bg">
                        <div className="w-20 h-20 rounded-full bg-[#1D4ED8]/30 border border-[#60A5FA]/40 flex items-center justify-center font-display text-2xl font-semibold text-white mb-3">
                          {spotlight.initials}
                        </div>
                        <p className="text-base font-medium text-white">{spotlight.name}</p>
                        <p className="text-xs text-white/60 mt-0.5">
                          {spotlight.cameraOn ? 'Audio focus' : 'Camera turned off'}
                        </p>
                      </div>
                    )}

                    {/* Contrast scrim & speaker label */}
                    {!screenSharing && (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0F19]/85 to-transparent pointer-events-none"
                        />
                        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-white">
                          <span className="font-medium">
                            {spotlight.name} · {spotlight.role}
                          </span>
                          <span className="text-white/75">{spotlight.location}</span>
                        </div>
                      </>
                    )}

                    {/* Floating Reactions */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-14 right-8 w-40 h-56 overflow-visible"
                    >
                      <AnimatePresence>
                        {reactions.map((r) => (
                          <motion.div
                            key={r.id}
                            initial={{ opacity: 0, y: 20, x: r.xOffset, scale: 0.9 }}
                            animate={{ opacity: 1, y: -140, x: r.xOffset, scale: 1 }}
                            exit={{ opacity: 0, y: -180, scale: 0.95 }}
                            transition={{ duration: 1.5, ease: EASE_EXPO }}
                            className="absolute bottom-0 right-0 px-3 py-1.5 rounded-full bg-[#1D4ED8] text-white text-xs font-medium shadow-lg whitespace-nowrap"
                          >
                            {r.label}
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Filmstrip Participant Row */}
                  <div className="shrink-0 grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                    {participants.map((p) => {
                      const isSpot = p.id === spotlight.id && !screenSharing;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setScreenSharing(false);
                            setSpotlightId(p.id);
                          }}
                          className={`relative h-20 rounded-lg overflow-hidden border text-left transition-all cursor-pointer ${
                            isSpot
                              ? 'border-[#60A5FA] bg-[#1D4ED8]/20'
                              : 'border-white/10 bg-[#141B2B] hover:border-white/25'
                          }`}
                        >
                          {p.avatar ? (
                            <SafeImage
                              src={p.avatar}
                              alt={p.name}
                              className="w-full h-full object-cover object-top opacity-90"
                              fallbackTitle={p.initials}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center font-display text-sm font-semibold text-white/80">
                              {p.initials}
                            </div>
                          )}
                          <div className="absolute inset-x-0 bottom-0 px-2 py-1 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between gap-1 text-[11px] text-white">
                            <span className="truncate">{p.name.split(' ')[0]}</span>
                            {p.handRaised && (
                              <Hand className="w-3 h-3 text-[#FBBF24] shrink-0" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {stageView === 'whiteboard' && (
                <motion.div
                  key="whiteboard-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: EASE_EXPO }}
                  className="h-full"
                >
                  <WhiteboardCanvas className="h-full text-[#111726]" />
                </motion.div>
              )}

              {stageView === 'lab' && (
                <motion.div
                  key="lab-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: EASE_EXPO }}
                  className="h-full overflow-y-auto rounded-xl border border-white/10 bg-[#141B2B] p-5 md:p-7"
                >
                  <WaveLab theme="dark" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Control Rail */}
          <div className="shrink-0 pt-3 mt-1 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setMicOn((m) => !m)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                micOn
                  ? 'bg-white text-[#0E131F]'
                  : 'bg-white/10 text-white hover:bg-white/15'
              }`}
            >
              {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              <span>{micOn ? 'Mute' : 'Unmute'}</span>
            </button>

            <button
              type="button"
              onClick={() => setCamOn((c) => !c)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                camOn
                  ? 'bg-white/10 text-white hover:bg-white/15'
                  : 'bg-[#DC2626]/20 text-[#FCA5A5] border border-[#DC2626]/40'
              }`}
            >
              {camOn ? <Camera className="w-4 h-4" /> : <CameraOff className="w-4 h-4" />}
              <span>{camOn ? 'Camera On' : 'Camera Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setStageView('stage');
                setScreenSharing((s) => !s);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                screenSharing
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-white/10 text-white hover:bg-white/15'
              }`}
            >
              <MonitorUp className="w-4 h-4" />
              <span>{screenSharing ? 'Stop Share' : 'Share Deck'}</span>
            </button>

            <button
              type="button"
              onClick={toggleHand}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                handRaised
                  ? 'bg-[#D97706] text-white'
                  : 'bg-white/10 text-white hover:bg-white/15'
              }`}
            >
              <Hand className="w-4 h-4" />
              <span>{handRaised ? 'Lower Hand' : 'Raise Hand'}</span>
            </button>

            <button
              type="button"
              onClick={() => triggerReaction('Agreed')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md bg-white/10 text-white hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ThumbsUp className="w-4 h-4" />
              <span>React</span>
            </button>
          </div>
        </div>

        {/* Right Side Panel (Chat / Poll / Notes / People) */}
        <aside className="w-full lg:w-[360px] h-72 lg:h-auto shrink-0 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#0E131F] flex flex-col overflow-hidden">
          <div
            className="shrink-0 grid grid-cols-4 border-b border-white/10"
            role="tablist"
            aria-label="Classroom side panel"
          >
            {(
              [
                { id: 'chat', label: 'Chat' },
                { id: 'poll', label: 'Poll' },
                { id: 'notes', label: 'Notes' },
                { id: 'people', label: `People (${participants.length})` },
              ] as const
            ).map((tab) => {
              const active = sideTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSideTab(tab.id)}
                  className={`relative py-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active ? 'text-white' : 'text-white/55 hover:text-white/85'
                  }`}
                >
                  <span>{tab.label}</span>
                  {active && (
                    <motion.span
                      layoutId="room-side-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#60A5FA]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
            {sideTab === 'chat' && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={msg.isSelf ? 'pl-6' : ''}>
                      <div className="flex items-baseline justify-between gap-2 text-[11px] mb-1">
                        <span className="font-medium text-white">
                          {msg.sender}
                          <span className="text-white/45 font-normal ml-1.5">
                            {msg.role}
                          </span>
                        </span>
                        <span className="font-mono text-white/40 tabular-nums">
                          {msg.time}
                        </span>
                      </div>
                      <p
                        className={`text-xs leading-relaxed p-3 rounded-lg ${
                          msg.isSelf
                            ? 'bg-[#1D4ED8]/30 text-white border border-[#60A5FA]/30'
                            : 'bg-white/[0.05] text-white/85'
                        }`}
                      >
                        {msg.text}
                      </p>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>

                <form
                  onSubmit={handleSendMessage}
                  className="shrink-0 p-3 border-t border-white/10 flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={draftMsg}
                    onChange={(e) => setDraftMsg(e.target.value)}
                    placeholder="Write a message to class..."
                    className="flex-1 min-w-0 px-3 py-2 text-xs bg-white/[0.06] border border-white/10 rounded-md text-white placeholder:text-white/40 focus:border-[#60A5FA]"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="p-2 rounded-md bg-[#1D4ED8] hover:bg-[#1E40AF] text-white transition-colors cursor-pointer shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </>
            )}

            {sideTab === 'poll' && (
              <div className="flex-1 overflow-y-auto p-5">
                <p className="text-xs font-medium text-[#60A5FA] mb-1.5">
                  Active Class Poll
                </p>
                <h4 className="font-display text-base font-semibold text-white mb-5 leading-snug">
                  Which phase offset produces complete destructive cancellation between two equal waves?
                </h4>
                <div className="space-y-2.5">
                  {pollOptions.map((opt) => {
                    const count = opt.votes + (votedOptionId === opt.id ? 1 : 0);
                    const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                    const selected = votedOptionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleVote(opt.id)}
                        className={`relative w-full text-left p-3.5 rounded-lg border overflow-hidden transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#60A5FA] bg-[#60A5FA]/10'
                            : 'border-white/12 hover:border-white/25 bg-white/[0.02]'
                        }`}
                      >
                        <motion.div
                          initial={false}
                          animate={{ scaleX: pct / 100 }}
                          transition={{ duration: 0.45, ease: EASE_EXPO }}
                          style={{ transformOrigin: 'left' }}
                          className="absolute inset-0 bg-white/[0.08] pointer-events-none"
                        />
                        <div className="relative flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-white flex items-center gap-1.5">
                            {selected && <Check className="w-3.5 h-3.5 text-[#60A5FA]" />}
                            <span>{opt.label}</span>
                          </span>
                          <span className="font-mono tabular-nums text-white/75 shrink-0">
                            {pct}%
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-4 text-[11px] font-mono text-white/45 tabular-nums">
                  {totalVotes} total responses · Saved automatically
                </p>
              </div>
            )}

            {sideTab === 'notes' && (
              <div className="flex-1 flex flex-col p-4 min-h-0">
                <div className="flex items-center justify-between text-[11px] text-white/55 mb-2">
                  <span>Personal Course Notebook</span>
                  <span className="font-mono tabular-nums">{notesSavedAt}</span>
                </div>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="flex-1 w-full resize-none bg-white/[0.04] border border-white/10 rounded-lg p-3.5 text-xs leading-relaxed text-white/90 placeholder:text-white/35 focus:border-[#60A5FA]"
                  placeholder="Write your notes here — saved locally for this course..."
                />
              </div>
            )}

            {sideTab === 'people' && (
              <div className="flex-1 overflow-y-auto divide-y divide-white/8">
                {participants.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setScreenSharing(false);
                      setSpotlightId(p.id);
                      setStageView('stage');
                    }}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-white/[0.04] text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-xs font-semibold text-white shrink-0">
                        {p.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-white truncate">{p.name}</p>
                        <p className="text-[11px] text-white/50 truncate">
                          {p.role} · {p.location}
                        </p>
                      </div>
                    </div>
                    <div className="text-[11px] text-white/60 shrink-0">
                      {p.handRaised ? (
                        <span className="text-[#FBBF24] font-medium">Hand raised</span>
                      ) : p.id === spotlightId ? (
                        <span className="text-[#60A5FA]">Spotlight</span>
                      ) : (
                        <span>Focus</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </motion.div>
  );
}
