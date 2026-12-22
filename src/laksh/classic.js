import { initialConfig } from '../data/initialState';
import { templates } from '../data/templates';
import { PERSON } from './content';

// The standard ResumeDeck view of /laksh: what strict readers (recruiters, ATS, campus portals) get by default.
// Shaped by the "high-package resumes" research (18 Oct 2026, Obsidian: 01 About Me/Top Package Resume Research):
// one page, single column, plain ATS template, no photo, no summary (only /laksh-mu shows it), Education first, bullets that
// name what was built and the proof (tests, audits, live link), visible URLs, skills grouped by type.
// Rule: only facts that are true. Where a real number would strengthen a line, add it (see the note at the bottom).
// The creative page (LakshResume.jsx) holds the longer story.

export const CLASSIC_SUMMARY = "Full-stack developer and co-founder of Arklin, a two-person web and app studio, and Tech Head at ShiftsDeal, where a first-version venue-booking site became a live platform with payments and an owner dashboard. Led the team behind Parallax, a phone-video-to-3D navigation system and a Namma Space finalist (Techfest IIT Bombay, with Juspay). First-year B.Tech Data Science and AI student at Masters' Union.";

const bullets = (lines) => lines.map((l) => `- ${l}`).join('\n');

export const classicResume = () => {
  const data = {
    personal: {
      name: PERSON.name,
      title: "Full-Stack Developer | Co-founder, Arklin | B.Tech Data Science & AI, Masters' Union",
      email: PERSON.email,
      phone: '',
      location: PERSON.location,
      linkedin: PERSON.linkedin,
      github: PERSON.github,
      portfolio: PERSON.portfolio,
      photoUrl: '',
      summary: CLASSIC_SUMMARY,
    },
    education: [
      { id: 'edu-mu', institution: "Masters' Union", degree: 'B.Tech, Data Science and AI', year: 'Aug 2026 - Aug 2030', details: '' },
      { id: 'edu-school', institution: 'Sunbeam School Lahartara, Varanasi (2024 - 2026); Chinmaya International Residential School, Coimbatore', degree: 'Grade XII, PCM with Computer Science; Class X, House Captain', year: 'Apr 2019 - Mar 2026', details: '' },
    ],
    experience: [
      {
        id: 'arklin', role: 'Co-founder', company: 'Arklin, Gurugram', year: 'Jul 2026 - Present',
        details: bullets([
          'Co-founded a two-person web and app studio building websites, online stores, apps and AI tools for businesses; lead the web side (company sites, admin panels, payments) and run client projects from first brief to launch.',
        ]),
      },
      {
        id: 'shiftsdeal', role: 'Tech Head (joined as Tech and Growth Intern)', company: 'ShiftsDeal, Delhi (hybrid)', year: 'Aug 2026 - Present',
        details: bullets([
          'Sole engineer on an early-stage venue-booking marketplace: built the website and took it to production, now listing 120+ venues.',
          'Added Razorpay payments, a venue-owner dashboard, an admin panel and AI-assisted search; own SEO for the venue listings (metadata, structured data, Search Console).',
        ]),
      },
      {
        id: 'bestow', role: 'Web Developer, intern then freelance', company: 'Bestow (remote)', year: 'Aug 2026 - Nov 2026',
        details: bullets([
          'Built 5+ company websites with custom CMS admin panels and MySQL databases for the agency\'s clients, from UI design to testing and handover, so each client\'s team can edit and run their own site.',
        ]),
      },
      {
        id: 'unified', role: 'Full Stack Web Developer Intern', company: 'Unified Mentor (remote)', year: 'Oct 2025 - Dec 2025',
        details: bullets([
          'Shipped four production apps: Helios (music player, music.lakshpradhwani.com), Calibridge (calendar exporter), CogniSync (academic appointments and messaging with role-based access) and MarketBridge (local-merchant marketplace).',
        ]),
      },
      {
        id: 'moreyeahs', role: 'Web Developer Intern', company: 'MoreYeahs (remote)', year: 'Aug 2025 - Sep 2025',
        details: bullets([
          'Built GigX, a Django gig marketplace: token-authenticated REST APIs, Seeker and Provider roles, CRUD with filtering, search and favourites.',
        ]),
      },
      {
        id: 'kavana', role: 'IT Intern', company: 'Hotel Kavana, Varanasi (on-site)', year: 'Jun 2025',
        details: bullets(['20-day internship in hotel IT: network maintenance, POS integrations and workflow automation.']),
      },
    ],
    skills: [],
    achievements: [
      'Techfest 2026, IIT Bombay, finalist in four competitions: Namma Space (Juspay), Anveshak (object detection), ZeroTrust AI (Zscaler) and Algo Trading Innovation Challenge (Delta Exchange, first runner-up)',
      'Regional Winner, VVM National Science Competition (2023), advanced to the national level; Top 100 nationwide, Sri Shakthi Online Space Quiz (2025)',
      '2nd place, Robowars at Impetus 2025; 2nd place, AFS Tech Ramble Web Wizards, a live API-driven travel app built in a two-hour sprint (2025)',
      'National-level shooter; House Captain; Round Square organizing committee (2025); campaign organizer, One Knowledge One World (2023)',
      'Certifications: Cyber Investigator, DeepCytes Cyber Labs (2025); Store Listing Certificate, Google Play Academy (2024); IIT Madras eight-week AI and problem-solving programme (2025)',
    ],
    community: [],
    custom: {
      projects: {
        title: 'Projects',
        content: bullets([
          'Parallax, Namma Space finalist, Techfest IIT Bombay with Juspay (namma-space-finals.pages.dev): led a team of two that turned iPhone video of a hall and lobby into a walkable 3D twin in the browser, with search across 38 places, obstacle-aware routes and phone AR navigation; 5.08M Gaussian splats, 26.55 dB PSNR on 181 held-out frames. Python, COLMAP, JavaScript, WebGL.',
          'Calibridge (calibridge.lakshpradhwani.com): offline-first calendar PWA in strict TypeScript with RFC 5545 .ics import/export, recurring events and time zones; 43 Playwright end-to-end tests in CI, axe WCAG 2.1 AA audits, Lighthouse 100 on all four (mobile).',
          'ResumeDeck (resumedeck.lakshpradhwani.com): free ATS resume builder for students and freshers; 16 templates, a built-in ATS reader that scores any resume, text-based PDF export, import and click-to-edit.',
        ]),
      },
      skillsLine: {
        title: 'Skills',
        content: [
          'Languages: TypeScript, JavaScript, Python, SQL',
          'Web: React, Next.js, Node.js, Django, REST APIs, Tailwind, HTML and CSS, Razorpay',
          '3D and vision: COLMAP, Gaussian splatting, Three.js, WebGL, MediaPipe, OpenCV',
          'Data and AI: MySQL, PostgreSQL, MongoDB, Supabase, Firebase, NumPy, Pandas, scikit-learn',
          'Testing and tools: Playwright, Vitest, axe, Git and GitHub',
        ].join('\n'),
      },
    },
  };

  const sectionOrder = [
    { id: 'summary', label: 'Profile Summary', visible: false, type: 'standard' },
    { id: 'education', label: 'Education', visible: true, type: 'standard' },
    { id: 'experience', label: 'Experience', visible: true, type: 'standard' },
    { id: 'projects', label: 'Projects', visible: true, type: 'custom' },
    { id: 'skillsLine', label: 'Skills', visible: true, type: 'custom' },
    { id: 'skills', label: 'Skills', visible: false, type: 'standard' },
    { id: 'achievements', label: 'Awards and Activities', visible: true, type: 'standard' },
    { id: 'community', label: 'Volunteering', visible: false, type: 'standard' },
  ];

  const config = {
    ...initialConfig,
    ...templates.ats.config,
    activeTemplate: 'ats',
    showLinkUrls: true,
    spacingScale: 'compact',
  };

  return { data, config, sectionOrder };
};

// Lines that get stronger with a real number from Laksh (never guess; leave out until known):
// ShiftsDeal (bookings or users), Unified Mentor (users or traffic of the four apps),
// Calibridge (Lighthouse or axe result).
