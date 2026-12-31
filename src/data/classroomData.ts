export type SubjectCategory = 'All' | 'Design' | 'Physics' | 'Mathematics' | 'Computer Science';

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  subject: Exclude<SubjectCategory, 'All'>;
  instructor: string;
  instructorRole: string;
  durationWeeks: number;
  sessionsPerWeek: number;
  cohortSize: number;
  nextStart: string;
  level: string;
  image?: string;
  summary: string;
  outcomes: string[];
  syllabus: { week: string; topic: string; format: string }[];
  accentTone: 'cobalt' | 'slate' | 'amber' | 'emerald';
}

export interface ClassroomMode {
  id: 'seminar' | 'whiteboard' | 'simulation' | 'archive';
  index: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface ScheduleSession {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  time: string;
  duration: string;
  courseId: string;
  courseTitle: string;
  instructor: string;
  format: 'Live Seminar' | 'Studio Critique' | 'Guided Lab' | 'Office Hours';
  seatsTotal: number;
  seatsTaken: number;
}

export interface Participant {
  id: string;
  name: string;
  role: 'Instructor' | 'Teaching Fellow' | 'Student';
  location: string;
  avatar?: string;
  initials: string;
  muted: boolean;
  cameraOn: boolean;
  handRaised: boolean;
  speaking: boolean;
}

export interface ChatMessage {
  id: string;
  sender: string;
  role: string;
  time: string;
  text: string;
  isSelf?: boolean;
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  institution: string;
  outcome: string;
}

export const IMAGES = {
  heroStudio: '/src/assets/images/hero_virtual_classroom_1798689792432.jpg',
  instructorSeminar: '/src/assets/images/instructor_seminar_1798689794007.jpg',
  physicsLab: '/src/assets/images/course_physics_lab_1798689794099.jpg',
  designStudio: '/src/assets/images/course_design_studio_1798689793467.jpg',
  studentCollaboration: '/src/assets/images/student_collaboration_1798689795241.jpg',
};

export const PROOF_METRICS = [
  {
    value: '94.2%',
    label: 'Cohort completion rate',
    context: 'Across 18 live terms, 2024–2026',
  },
  {
    value: '18',
    label: 'Learners per seminar room',
    context: 'Average capped studio group size',
  },
  {
    value: '140+',
    label: 'Weekly live sessions',
    context: 'Four global timezone blocks',
  },
  {
    value: '4.9 / 5',
    label: 'Learner clarity rating',
    context: 'From 3,840 end-of-term evaluations',
  },
];

export const CLASSROOM_MODES: ClassroomMode[] = [
  {
    id: 'seminar',
    index: '01',
    label: 'Live Seminar',
    title: 'Focused stage layout designed for discussion',
    description:
      'Keep the instructor, shared slide frame, and active speakers cleanly arranged with spatial focus transitions instead of crowded video tiles.',
    highlights: [
      'Automatic spotlight shift when a learner raises their hand',
      'Low-friction microphone and camera controls anchored in one rail',
      'Direct reactions that float briefly without obscuring slides',
    ],
  },
  {
    id: 'whiteboard',
    index: '02',
    label: 'Shared Whiteboard',
    title: 'Sketch equations, floor plans, and diagrams together',
    description:
      'A responsive pressure-friendly canvas with pen, highlighter, eraser, undo history, and instant PNG export so notes never disappear after class.',
    highlights: [
      'Clean drafting grid background for aligned geometry and graphs',
      'Curated academic ink palette with adjustable stroke thickness',
      'One-click snapshot export for revision binders and studio reviews',
    ],
  },
  {
    id: 'simulation',
    index: '03',
    label: 'Concept Lab',
    title: 'Turn static textbook curves into live classroom models',
    description:
      'Adjust physical parameters directly on stage while learners watch harmonic waves, refraction angles, and phase shifts update in real time.',
    highlights: [
      'Synchronized dual-wave interference visualizer inside the room',
      'Explicit numeric readouts for frequency, amplitude, and phase shift',
      'Resettable presets for rapid compare-and-contrast lectures',
    ],
  },
  {
    id: 'archive',
    index: '04',
    label: 'Notes & Polls',
    title: 'Capture understanding while the lesson is still unfolding',
    description:
      'Run rapid concept polls with animated live tally bars and store personal session notes locally per course so every learner leaves with a record.',
    highlights: [
      'Real-time anonymous quick-check polls inside the side panel',
      'Persistent per-course lesson notebook stored right in the browser',
      'Threaded class discussion log kept alongside the active slide',
    ],
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'arch-204',
    code: 'ARCH 204',
    title: 'Spatial Systems & Daylight Drafting',
    subject: 'Design',
    instructor: 'Dr. Claire Lindholm',
    instructorRole: 'Principal Architect & Lecturer',
    durationWeeks: 8,
    sessionsPerWeek: 2,
    cohortSize: 16,
    nextStart: 'Jan 12, 2027',
    level: 'Intermediate',
    image: IMAGES.designStudio,
    summary:
      'Learn how natural light, proportion, and structural grids shape calm interior environments through live desk critiques and collaborative floor-plan markup.',
    outcomes: [
      'Draft scaled plan-section studies with accurate solar angles',
      'Present weekly pin-up critiques in a live small-group studio',
      'Compile a four-project portfolio reviewed by visiting architects',
    ],
    syllabus: [
      { week: 'Week 1–2', topic: 'Orthographic Grids & Scale Discipline', format: 'Live Studio' },
      { week: 'Week 3–4', topic: 'Daylight Aperture & Shadow Modeling', format: 'Guided Lab' },
      { week: 'Week 5–6', topic: 'Circulation Rhythm & Material Weight', format: 'Critique Session' },
      { week: 'Week 7–8', topic: 'Capstone Pavilion Review & Archive', format: 'Final Pin-Up' },
    ],
    accentTone: 'cobalt',
  },
  {
    id: 'phys-112',
    code: 'PHYS 112',
    title: 'Wave Optics & Harmonic Motion',
    subject: 'Physics',
    instructor: 'Prof. Martin Okafor',
    instructorRole: 'Experimental Physicist',
    durationWeeks: 6,
    sessionsPerWeek: 2,
    cohortSize: 20,
    nextStart: 'Jan 14, 2027',
    level: 'Foundations',
    image: IMAGES.physicsLab,
    summary:
      'Build intuition for refraction, superposition, and standing waves by manipulating interactive simulations alongside live optical bench demonstrations.',
    outcomes: [
      'Predict constructive and destructive interference patterns accurately',
      'Measure refractive indices from refraction geometry plots',
      'Solve multi-step harmonic oscillator models during studio workshops',
    ],
    syllabus: [
      { week: 'Week 1–2', topic: 'Simple Harmonic Motion & Phase Space', format: 'Live Seminar' },
      { week: 'Week 3–4', topic: 'Wave Superposition & Beat Frequencies', format: 'Interactive Lab' },
      { week: 'Week 5', topic: 'Refraction, Prisms & Thin Lenses', format: 'Demo Studio' },
      { week: 'Week 6', topic: 'Diffraction Gratings & Problem Colloquium', format: 'Review Session' },
    ],
    accentTone: 'amber',
  },
  {
    id: 'math-301',
    code: 'MATH 301',
    title: 'Linear Algebra Through Geometry',
    subject: 'Mathematics',
    instructor: 'Dr. Priya Nair',
    instructorRole: 'Applied Mathematician',
    durationWeeks: 8,
    sessionsPerWeek: 2,
    cohortSize: 18,
    nextStart: 'Jan 18, 2027',
    level: 'Intermediate',
    image: IMAGES.instructorSeminar,
    summary:
      'Move beyond rote matrix arithmetic to see eigenvalues, projections, and singular value decompositions as vivid geometric transformations on screen.',
    outcomes: [
      'Visualize matrix transformations in two and three dimensions',
      'Apply least-squares projection to noisy experimental datasets',
      'Prove core subspace theorems clearly during live whiteboard sessions',
    ],
    syllabus: [
      { week: 'Week 1–2', topic: 'Vector Spaces, Basis & Linear Maps', format: 'Whiteboard Seminar' },
      { week: 'Week 3–4', topic: 'Determinants as Area & Volume Factors', format: 'Visual Lab' },
      { week: 'Week 5–6', topic: 'Orthogonality, Projections & QR', format: 'Problem Studio' },
      { week: 'Week 7–8', topic: 'Eigenvalues & Spectral Decomposition', format: 'Capstone Talk' },
    ],
    accentTone: 'emerald',
  },
  {
    id: 'cs-220',
    code: 'CS 220',
    title: 'Interactive Interfaces & Motion Systems',
    subject: 'Computer Science',
    instructor: 'Daniel Morales',
    instructorRole: 'Staff Design Engineer',
    durationWeeks: 6,
    sessionsPerWeek: 2,
    cohortSize: 15,
    nextStart: 'Jan 20, 2027',
    level: 'Applied',
    image: IMAGES.studentCollaboration,
    summary:
      'Architect crisp, accessible web interfaces with GPU-friendly transitions, spring physics, and thoughtful state choreography built live in code critiques.',
    outcomes: [
      'Implement compositor-only scroll and layout animations',
      'Audit keyboard accessibility, focus order, and reduced-motion paths',
      'Ship a complete interactive learning module with documentation',
    ],
    syllabus: [
      { week: 'Week 1–2', topic: 'Layout Systems & Typographic Scale', format: 'Live Coding' },
      { week: 'Week 3–4', topic: 'Spring Dynamics & Shared Layout Motion', format: 'Studio Lab' },
      { week: 'Week 5', topic: 'Performance Budgets & Reduced Motion', format: 'Code Review' },
      { week: 'Week 6', topic: 'Public Critique & Final Showcase', format: 'Demo Day' },
    ],
    accentTone: 'slate',
  },
];

export const WEEKLY_SCHEDULE: ScheduleSession[] = [
  {
    id: 'sess-mon-1',
    day: 'Monday',
    time: '09:30 UTC',
    duration: '75 min',
    courseId: 'arch-204',
    courseTitle: 'Spatial Systems & Daylight Drafting',
    instructor: 'Dr. Claire Lindholm',
    format: 'Live Seminar',
    seatsTotal: 16,
    seatsTaken: 12,
  },
  {
    id: 'sess-mon-2',
    day: 'Monday',
    time: '16:00 UTC',
    duration: '60 min',
    courseId: 'math-301',
    courseTitle: 'Linear Algebra Through Geometry',
    instructor: 'Dr. Priya Nair',
    format: 'Studio Critique',
    seatsTotal: 18,
    seatsTaken: 14,
  },
  {
    id: 'sess-tue-1',
    day: 'Tuesday',
    time: '13:00 UTC',
    duration: '90 min',
    courseId: 'phys-112',
    courseTitle: 'Wave Optics & Harmonic Motion',
    instructor: 'Prof. Martin Okafor',
    format: 'Guided Lab',
    seatsTotal: 20,
    seatsTaken: 16,
  },
  {
    id: 'sess-wed-1',
    day: 'Wednesday',
    time: '11:00 UTC',
    duration: '75 min',
    courseId: 'cs-220',
    courseTitle: 'Interactive Interfaces & Motion Systems',
    instructor: 'Daniel Morales',
    format: 'Live Seminar',
    seatsTotal: 15,
    seatsTaken: 11,
  },
  {
    id: 'sess-thu-1',
    day: 'Thursday',
    time: '14:30 UTC',
    duration: '60 min',
    courseId: 'arch-204',
    courseTitle: 'Spatial Systems & Daylight Drafting',
    instructor: 'Dr. Claire Lindholm',
    format: 'Studio Critique',
    seatsTotal: 16,
    seatsTaken: 13,
  },
  {
    id: 'sess-fri-1',
    day: 'Friday',
    time: '10:00 UTC',
    duration: '60 min',
    courseId: 'phys-112',
    courseTitle: 'Wave Optics & Harmonic Motion',
    instructor: 'Prof. Martin Okafor',
    format: 'Office Hours',
    seatsTotal: 20,
    seatsTaken: 9,
  },
];

export const INITIAL_PARTICIPANTS: Participant[] = [
  {
    id: 'p-1',
    name: 'Dr. Claire Lindholm',
    role: 'Instructor',
    location: 'Copenhagen',
    avatar: IMAGES.instructorSeminar,
    initials: 'CL',
    muted: false,
    cameraOn: true,
    handRaised: false,
    speaking: true,
  },
  {
    id: 'p-2',
    name: 'Prof. Martin Okafor',
    role: 'Teaching Fellow',
    location: 'London',
    avatar: IMAGES.heroStudio,
    initials: 'MO',
    muted: true,
    cameraOn: true,
    handRaised: false,
    speaking: false,
  },
  {
    id: 'p-3',
    name: 'Amara Mensah',
    role: 'Student',
    location: 'Accra',
    initials: 'AM',
    muted: true,
    cameraOn: true,
    handRaised: true,
    speaking: false,
  },
  {
    id: 'p-4',
    name: 'Tomasz Zielinski',
    role: 'Student',
    location: 'Krakow',
    initials: 'TZ',
    muted: true,
    cameraOn: false,
    handRaised: false,
    speaking: false,
  },
  {
    id: 'p-5',
    name: 'Sora Takahashi',
    role: 'Student',
    location: 'Kyoto',
    initials: 'ST',
    muted: true,
    cameraOn: true,
    handRaised: false,
    speaking: false,
  },
];

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'c-1',
    sender: 'Dr. Claire Lindholm',
    role: 'Instructor',
    time: '09:32',
    text: 'Welcome back everyone. Open the Concept Lab tab if you want to adjust wave phase alongside today’s sketch.',
  },
  {
    id: 'c-2',
    sender: 'Amara Mensah',
    role: 'Student',
    time: '09:34',
    text: 'When phase shift hits 180°, the resultant amplitude cancels cleanly to zero on the simulation graph.',
  },
  {
    id: 'c-3',
    sender: 'Prof. Martin Okafor',
    role: 'Fellow',
    time: '09:35',
    text: 'Exact match — try setting both frequencies to 2.0 Hz and dragging the phase slider slowly to observe nodes.',
  },
];

export const INITIAL_POLL_OPTIONS: PollOption[] = [
  { id: 'opt-a', label: '0° (in phase — constructive)', votes: 4 },
  { id: 'opt-b', label: '90° (quarter cycle offset)', votes: 2 },
  { id: 'opt-c', label: '180° (anti-phase — destructive)', votes: 9 },
  { id: 'opt-d', label: 'Depends on wave amplitude only', votes: 1 },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Before moving our graduate seminar to Cadence, remote critiques felt flat and scattered across four browser tabs. Having the drafting whiteboard and concept slider in one quiet frame lifted weekly studio attendance immediately.',
    author: 'Dr. Henrik Solberg',
    role: 'Chair of Architectural Studies',
    institution: 'Nordic Institute of Design',
    outcome: '96% live critique attendance across 12-week term',
  },
  {
    quote:
      'Working through harmonic motion equations while sliding phase angle live finally made superposition click. I kept every exported board snapshot and reviewed them directly before finals.',
    author: 'Nadia Benali',
    role: 'Second-Year Physics Undergraduate',
    institution: 'University of Lyon Cohort',
    outcome: 'Improved lab midterm score from 74% to 91%',
  },
];
