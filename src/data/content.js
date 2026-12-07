import portraitImg from '../assets/portrait.svg';

/**
 * Single source of truth for all portfolio content (SRS §3 & §8.4).
 * Update this file to change any text, links, projects, or achievements
 * without modifying React components.
 */

export const profile = {
  name: 'Telukutla Saiteja',
  shortName: 'Saiteja',
  // Footer wordmark: 'SAITEJA' or 'TELUKUTLA SAITEJA' (SRS §3.1 open item #4)
  footerWordmark: 'SAITEJA',
  title: 'Learning. Building. Experimenting.',
  tag: '[ ECE · VLSI & FULL-STACK DEVELOPMENT ]',
  intro:
    "Hi, I'm Saiteja — a B.Tech Electronics and Communication Engineering student building full-stack web apps, embedded hardware companions, and digital design workflows.",
  portrait: portraitImg,
  portraitAlt: 'Monochrome portrait of Telukutla Saiteja',
  // Update with your public email and Formspree/EmailJS endpoint (SRS §11.1 #5, #6)
  email: 'saitejatelukutla@gmail.com',
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
  resumeUrl: '/resume.pdf',
  links: {
    github: 'https://github.com/saitejx',
    linkedin: 'https://www.linkedin.com/in/saitejx',
  },
};

export const skills = [
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    group: 'Backend & Data',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Python', 'Java', 'Maven', 'PostgreSQL', 'Supabase'],
  },
  {
    group: 'Tools',
    items: ['Arduino IDE', 'MATLAB', 'Mentor Graphics', 'Vivado', 'VS Code', 'Git', 'GitHub'],
  },
  {
    group: 'VLSI & Digital Design',
    items: ['Verilog HDL', 'Digital Electronics', 'Design Verification (RTL)', 'Embedded Systems'],
  },
];

export const projects = [
  {
    title: 'PrepAI: AI-Powered Interview Simulator',
    stack: ['React', 'TypeScript', 'Node.js', 'Supabase', 'Groq API (LLaMA 3)'],
    summary:
      'Role-specific technical interview simulator with real-time speech capture and multi-metric AI evaluation.',
    highlights: [
      'Generates role-specific technical questions using Groq API (LLaMA 3)',
      'Captures spoken answers with the Web Speech API',
      'Evaluation engine grades technical accuracy, communication, and confidence',
      'Supabase (PostgreSQL) for auth and storage with an animated Tailwind CSS frontend',
    ],
    github: 'https://github.com/saitejx/AI-interview-Analyzer',
    demo: null,
    image: null,
  },
  {
    title: 'Rainfall Forecasting using MATLAB (SARIMA)',
    stack: ['MATLAB'],
    summary:
      'Seasonal ARIMA time-series model forecasting Hyderabad monthly rainfall for 2026–2027 against statistical baselines.',
    highlights: [
      'SARIMA(1,1,1)(1,0,1)12 model trained on 10+ years of Hyderabad monthly rainfall',
      'Forecasts 2026 to 2027 with residual standard deviation around ±21 mm',
      'Benchmarked against exponential smoothing (α = 0.3) and 7-month moving average',
      'Automated plot generation and Excel export pipeline',
    ],
    github: 'https://github.com/saitejx/SARIMA-RainfallForecast',
    demo: null,
    image: null,
  },
  {
    title: 'MochiMate: ESP32 Interactive Desktop Companion',
    stack: ['ESP32', 'C++', 'Arduino IDE'],
    summary:
      'Wi-Fi desktop hardware companion with expressive OLED animations, capacitive touch, and live telemetry.',
    highlights: [
      'Displays random animated expressions on an I2C OLED screen',
      'Capacitive touch sensor for interactive responses',
      'Receives Android notifications via MacroDroid over HTTP',
      'Shows live ambient temperature and AQI when idle',
    ],
    github: 'https://github.com/saitejx/dasai',
    demo: null,
    image: null,
  },
];

// Listed newest first (FR-EXP-01)
export const experience = [
  {
    role: 'Design Verification Trainee',
    org: 'Silicon Meta Systems',
    dates: 'May 2026 – June 2026',
    bullets: [
      'Implemented a low-power FIR filter comparing a Kogge-Stone Adder against a Ripple Carry Adder, integrated with Booth and Vedic multipliers, to evaluate power-performance trade-offs across design variants.',
      'Completed hands-on training in VLSI fundamentals and Verilog HDL, designing combinational circuits (multiplexers, decoders, encoders, comparators, adders/subtractors) and sequential circuits (shift registers, binary-to-gray/gray-to-binary converters) using gate-level and dataflow modeling.',
      'Designed and verified an ALU and parity generator/checker through Verilog coding practice and functional verification programs.',
    ],
  },
  {
    role: "Open Source Contributor",
    org: "Nexus Spring of Code (NSoC '26)",
    dates: '2026',
    bullets: [
      'Contributed to multiple open-source repositories through UI improvements, reusable component development, feature enhancements, and bug fixes.',
      'Merged approximately 500 pull requests across participating projects during the 60-day program.',
      "Ranked Top 4 among 1,000+ participants in NSoC '26.",
    ],
  },
];

// Listed newest first (FR-EXP-01)
export const achievements = [
  {
    title: "Top-4 — Nexus Spring of Code (NSoC) '26",
    detail:
      "Ranked among the top 4 contributors out of 1,000+ participants nationwide in a 60-day open-source sprint.",
    date: '2026',
    certificate: '/certificates/nsoc-2026.jpg',
    certificateLabel: 'Certificate of Excellence',
    verifyUrl: null,
  },
  {
    title: '1st Prize — DesignForge (UI/UX Competition)',
    detail:
      'Awarded Certificate of Achievement for excelling in DesignForge, organized by the Cygnus Club, Department of ECE, Anurag University.',
    date: '14 Oct 2025',
    certificate: '/certificates/designforge-2025.jpg',
    certificateLabel: 'Certificate of Achievement',
    verifyUrl: null,
  },
  {
    title: '3rd Prize — VLSI Voyage',
    detail: 'Secured 3rd prize at Anurag University.',
    date: '2025',
    certificate: null,
    certificateLabel: null,
    verifyUrl: null,
  },
  {
    title: 'NSS Volunteer — Anurag University',
    detail:
      'Participated in community service, awareness drives, and coordinated team events and social initiatives.',
    date: 'Sep 2025 – Present',
    certificate: null,
    certificateLabel: null,
    verifyUrl: null,
  },
];

export const education = [
  {
    program: 'B.Tech, Electronics and Communication Engineering',
    institution: 'Anurag University',
    years: 'Aug 2025 – Present',
    cgpa: '7.5 (Till 4th Semester)',
  },
  {
    program: 'Diploma, Electronics and Communication Engineering',
    institution: 'TKR College of Engineering and Technology',
    years: 'Aug 2022 – Apr 2025',
    cgpa: '8.19',
  },
];
