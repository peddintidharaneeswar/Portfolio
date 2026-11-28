export type ProjectCategory = 'All' | 'Systems & C' | 'Web' | 'Coursework';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  semester: string;
  summary: string;
  overview: string;
  stack: string[];
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
}

export interface CourseModule {
  code: string;
  title: string;
  semester: string;
  focus: string;
  topics: string[];
}

export interface ToolkitGroup {
  label: string;
  items: string[];
}

export interface AcademicMetric {
  label: string;
  value: string;
  detail: string;
}

export const STUDENT_PROFILE = {
  name: 'Dharaneeswar Peddinti',
  shortName: 'Dharaneeswar',
  college: 'G. Pullaiah College of Engineering, Kurnool',
  collegeShort: 'GPCET, Kurnool',
  branch: 'Computer Science & Engineering (CSE)',
  branchShort: 'CSE',
  year: '1st Year',
  location: 'Kurnool, Andhra Pradesh',
  email: 'peddintidharaneeswar17@gmail.com',
  headline: 'Building strong foundations in computer science and minimal web craft.',
  bioLead:
    'I am Dharaneeswar Peddinti, a first-year B.Tech CSE student at G. Pullaiah College of Engineering, Kurnool. I focus on understanding core programming from memory and logic up to clear, thoughtful interfaces.',
  aboutParagraphs: [
    'Starting my undergraduate journey in Computer Science & Engineering at G. Pullaiah College of Engineering, Kurnool, I spend my time bridging low-level problem solving in C and Python with clean, disciplined front-end engineering.',
    'Rather than chasing bloated frameworks early, I prefer building small, reliable utilities—command-line algorithm labs, minimalist study notebooks, and academic tools—that teach me how software actually behaves under constraints.',
  ],
  heroImage: '/src/assets/images/regenerated_image_1795615056328.webp',
  heroImageAlt: 'Portrait of Dharaneeswar Peddinti wearing glasses and a light collared shirt against a grey studio backdrop',
};

export const ACADEMIC_STRIP: AcademicMetric[] = [
  {
    label: 'Institution',
    value: 'G. Pullaiah College of Engineering',
    detail: 'Kurnool, Andhra Pradesh',
  },
  {
    label: 'Branch',
    value: 'Computer Science (CSE)',
    detail: 'B.Tech Undergraduate',
  },
  {
    label: 'Academic Year',
    value: '1st Year · 2026',
    detail: 'Foundational Engineering',
  },
  {
    label: 'Core Focus',
    value: 'C, Python & Web UI',
    detail: 'Problem Solving & Interfaces',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'c-algorithms-workbook',
    title: 'C Standard Algorithms & Pointer Lab',
    category: 'Systems & C',
    year: '2026',
    semester: 'Sem I',
    summary:
      'A structured collection of searching, sorting, and memory-safe matrix routines written from scratch in ANSI C.',
    overview:
      'Built alongside first-semester Problem Solving with C coursework to master pointers, dynamic allocation, and time-complexity tradeoffs without external libraries.',
    stack: ['C (C11)', 'GCC', 'Makefile', 'Unit Assertions'],
    highlights: [
      'Implemented binary search, merge sort, and custom dynamic array resizing with zero memory leaks under Valgrind checks.',
      'Documented step-by-step dry runs and space-complexity notes for peer study sessions.',
      'Added deterministic command-line test harnesses to verify edge cases such as empty and single-element inputs.',
    ],
    imageUrl: '/src/assets/images/project_c_algorithms_1795611644283.jpg',
    imageAlt: 'Graph paper with geometric tree diagrams, mechanical pencil, and brushed aluminum ruler',
    featured: true,
  },
  {
    id: 'minimal-study-notes',
    title: 'Monograph Study Reader',
    category: 'Web',
    year: '2026',
    semester: 'Sem I',
    summary:
      'Distraction-free lecture note reader focusing on crisp typography, keyboard navigation, and instant topic filtering.',
    overview:
      'Designed as an everyday companion for reviewing CSE lecture summaries on desktop and mobile screens without visual noise or cluttered sidebars.',
    stack: ['HTML5', 'TypeScript', 'Tailwind CSS', 'Local Storage'],
    highlights: [
      'Structured reading measure at 65ch for effortless long-form technical comprehension.',
      'Keyboard-first quick search and clean print stylesheet for exam revision sheets.',
      'Lightweight client-side persistence so pinned formulas stay ready offline.',
    ],
    imageUrl: '/src/assets/images/project_web_notes_1795611644709.jpg',
    imageAlt: 'Open laptop on pale wood desk showing a clean monochrome typographic document layout',
  },
  {
    id: 'campus-timetable-utility',
    title: 'GPCET Weekly Timetable & Lab Planner',
    category: 'Coursework',
    year: '2026',
    semester: 'Sem I',
    summary:
      'Compact weekly timetable and lab preparation tracker tailored for first-year CSE sections at Kurnool campus.',
    overview:
      'Created to organize theory periods, programming lab slots, and assignment deadlines in one scannable weekly view.',
    stack: ['React', 'TypeScript', 'Tabular Layout', 'CSS Grid'],
    highlights: [
      'Clean time-slot alignment using tabular numerals for fast morning schedule checks.',
      'Lab checklist drawer tracking C programming records and engineering drawing submissions.',
      'Responsive single-column agenda mode built for quick glances between classes.',
    ],
    imageUrl: '/src/assets/images/project_campus_utility_1795611643797.jpg',
    imageAlt: 'Printed timetable grid card beside a matte tablet on an engineering study desk',
  },
  {
    id: 'python-number-lab',
    title: 'Discrete Logic & Number Base Explorer',
    category: 'Systems & C',
    year: '2026',
    semester: 'Sem II',
    summary:
      'Interactive CLI and web converter demonstrating binary, octal, hexadecimal arithmetic and two’s complement representation.',
    overview:
      'A learning project connecting digital logic fundamentals with Python bitwise operations to visualize how integers are stored in hardware.',
    stack: ['Python 3', 'Bitwise Logic', 'TypeScript', 'Automated Tests'],
    highlights: [
      'Step-by-step radix conversion trace showing remainders and bit widths.',
      'Truth-table verifier for basic boolean identities and De Morgan’s laws.',
      'Verified against 40+ boundary test cases including negative signed integers.',
    ],
    imageUrl: '/src/assets/images/hero_student_workspace_1795611643797.jpg',
    imageAlt: 'Minimal student workstation with code editor open near natural window light',
  },
];

export const COURSEWORK: CourseModule[] = [
  {
    code: 'CS101',
    title: 'Problem Solving & Programming in C',
    semester: '1st Year · Sem I',
    focus: 'Control flow, arrays, pointers, structures, and file handling with disciplined memory practices.',
    topics: ['Pointers & Arrays', 'Recursion', 'Dynamic Memory', 'File I/O'],
  },
  {
    code: 'CS102',
    title: 'Python & Computational Thinking',
    semester: '1st Year · Sem II',
    focus: 'Algorithmic decomposition, clean scripting, data structures, and writing testable helper modules.',
    topics: ['Lists & Dictionaries', 'Modular Design', 'Complexity Basics', 'Unit Testing'],
  },
  {
    code: 'MA101',
    title: 'Engineering Mathematics & Logic',
    semester: '1st Year · Sem I–II',
    focus: 'Matrices, calculus, boolean algebra, and discrete structures forming the backbone of CS theory.',
    topics: ['Linear Algebra', 'Boolean Logic', 'Graph Foundations', 'Series & Calculus'],
  },
  {
    code: 'WD104',
    title: 'Web Fundamentals & Interface Craft',
    semester: 'Independent Study',
    focus: 'Semantic HTML, accessible DOM controls, modern CSS layout systems, and TypeScript.',
    topics: ['Semantic HTML', 'TypeScript', 'Responsive Grid', 'Accessibility'],
  },
];

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    label: 'Languages',
    items: ['C', 'Python', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frameworks & Styling',
    items: ['React', 'Tailwind CSS', 'Vite', 'Responsive Grids'],
  },
  {
    label: 'Tools & Workflow',
    items: ['Git & GitHub', 'VS Code', 'Linux CLI', 'GCC Compiler'],
  },
];

export interface AcademicMilestone {
  id: string;
  period: string;
  track: string;
  title: string;
  detail: string;
  takeaways: string[];
}

export const LEARNING_MILESTONES: AcademicMilestone[] = [
  {
    id: 'cse-induction',
    period: 'Aug 2026 · Sem I',
    track: 'Foundation',
    title: 'Joined B.Tech CSE at G. Pullaiah College of Engineering, Kurnool',
    detail:
      'Began formal undergraduate engineering studies with C programming, engineering physics, and linear algebra.',
    takeaways: [
      'Established daily problem-solving notes across core Sem I theory and lab courses.',
      'Set up a structured Linux CLI & GCC workflow for compiling and testing lab exercises.',
    ],
  },
  {
    id: 'c-pointer-lab',
    period: 'Sep 2026 · Lab Track',
    track: 'Systems & C',
    title: 'Completed Foundational C & CLI Problem Sets',
    detail:
      'Solved structured algorithmic exercises focusing on pointers, sorting, recursion, and modular memory-safe C code.',
    takeaways: [
      'Implemented searching, merge sort, and matrix routines in ANSI C with deterministic assertions.',
      'Verified pointer arithmetic and dynamic allocation habits without memory leaks.',
    ],
  },
  {
    id: 'discrete-math-logic',
    period: 'Oct 2026 · Theory',
    track: 'Mathematics',
    title: 'Applied Boolean Algebra & Number Systems in Code',
    detail:
      'Connected classroom engineering mathematics and digital logic with practical radix conversion and bitwise verification.',
    takeaways: [
      'Built an interactive two’s complement and binary-octal-hex trace utility.',
      'Documented proof-style dry runs for De Morgan’s laws and matrix transformations.',
    ],
  },
  {
    id: 'minimal-web-utilities',
    period: 'Nov 2026 · Independent',
    track: 'Web Craft',
    title: 'Designed & Built Minimal Study & Timetable Utilities',
    detail:
      'Started crafting accessible React and TypeScript interfaces for weekly lab planning and distraction-free reading.',
    takeaways: [
      'Created a compact GPCET CSE timetable planner using tabular numerals and CSS Grid.',
      'Focused on keyboard navigation, typographic measure, and calm neutral surfaces.',
    ],
  },
  {
    id: 'python-testing-sem2',
    period: 'Dec 2026 · Sem II Prep',
    track: 'Computational Thinking',
    title: 'Transitioned to Python Modularity & Unit Testing',
    detail:
      'Extended problem-solving habits into Python helper modules with clean data structures and automated edge-case tests.',
    takeaways: [
      'Separated pure logic functions from UI components for fast regression testing.',
      'Built clean multi-base CLI verifiers backed by deterministic test suites.',
    ],
  },
];

