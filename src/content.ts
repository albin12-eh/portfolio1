// src/data/content.ts — all editable copy lives here.
// Populated from Albin Johnson's resume. Swap freely as things change.

export const NAV_ITEMS = [
  { id: 'about', label: 'about', idx: '01.' },
  { id: 'skills', label: 'skills', idx: '02.' },
  { id: 'work', label: 'work', idx: '03.' },
  { id: 'path', label: 'path', idx: '04.' },
  { id: 'contact', label: 'contact', idx: '05.' },
] as const;

export const HERO_ROLES = [
  'I build full-stack web apps.',
  'React · Node · Express · MongoDB.',
  'AWS certified, cloud-curious.',
  'currently: open to work.',
];

export const TERMINAL_ROWS: { k: string; v: string }[] = [
  { k: 'role', v: 'Full Stack Developer' },
  { k: 'stack', v: 'MERN + AWS' },
  { k: 'based', v: 'Kerala, IN' },
  { k: 'status', v: 'open to work' },
];

export const TERMINAL_COMMANDS = ['whoami', 'npm run dev', 'ship it 🚀'];

export const MARQUEE = [
  'React.js', 'Node.js', 'Express.js', 'MongoDB', 'AWS',
  'Firebase', 'Flutter', 'Socket.io', 'Git', 'REST APIs',
];

export interface Skill {
  num: string;
  title: string;
  body: string;
  stack: string[];
}

export const SKILLS: Skill[] = [
  {
    num: '/ 01',
    title: 'Full-stack web',
    body: 'End-to-end MERN apps: React front ends wired to Express APIs and MongoDB, built during my internship at Mashup Stack and my own projects.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    num: '/ 02',
    title: 'Cloud & deployment',
    body: 'AWS Cloud Practitioner certified. Hands-on with EC2, S3, IAM, and VPC, deploying apps and applying IAM security basics.',
    stack: ['AWS EC2', 'S3', 'IAM', 'VPC'],
  },
  {
    num: '/ 03',
    title: 'Mobile & realtime',
    body: 'Flutter apps backed by Firebase, plus realtime features over Socket.io: auth, live data, and role-based access.',
    stack: ['Flutter', 'Firebase', 'Socket.io'],
  },
];

export interface Project {
  num: string;
  title: string;
  body: string;
  tags: string[];
  metaValue: string;
  metaLabel: string;
  year: string;
  href: string;
}

export const PROJECTS: Project[] = [
  {
    num: '001',
    title: 'CareerConnect',
    body: 'Full-stack job portal where seekers search and apply while recruiters post and manage openings. Auth, listings, and applications end to end on the MERN stack.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    metaValue: '.', metaLabel: '', year: '2025', href: '#',
  },
  {
    num: '002',
    title: 'SwiftChat',
    body: 'Realtime chat app with instant messaging and live updates powered by Socket.io over a MERN backend. Rooms, presence, and persisted history.',
    tags: ['React.js', 'Node.js', 'Socket.io', 'MongoDB'],
    metaValue: '.', metaLabel: '', year: '2025', href: '#',
  },
  {
    num: '003',
    title: 'Shopee',
    body: 'Flutter supermarket app on Firebase: role-based auth for Admin, Staff, and Customer, real-time product management, cart, and order checkout.',
    tags: ['Flutter', 'Firebase', 'Firestore'],
    metaValue: '.', metaLabel: '', year: '2026', href: '#',
  },
];

export interface Role {
  when: string;
  title: string;
  company: string;
  body: string;
}

export const TIMELINE: Role[] = [
  {
    when: '2025 - 2027',
    title: 'Master of Computer Applications (MCA)',
    company: 'Mar Thoma Institute of Information Technology, Ayur (MIIT) · Kerala University',
    body: 'Pursuing advanced studies in computer applications with a focus on software development, databases, and modern web technologies.',
  },
  {
    when: '2026',
    title: 'AWS Cloud Practitioner Intern',
    company: 'Trinity Technologies, Trivandrum',
    body: 'Built cloud practice projects on EC2, S3, IAM, and VPC. Configured and monitored resources, deployed sample apps, and applied IAM security best practices.',
  },
  {
    when: '2025',
    title: 'Full Stack Development Intern',
    company: 'Mashup Stack, Trivandrum',
    body: 'Shipped responsive MERN features front to back, built and integrated REST APIs, and worked with senior devs through Git, code reviews, and agile milestones.',
  },
  {
    when: '2021 — 2024',
    title: 'Bachelor of Computer Applications (BCA)',
    company: 'Don Bosco College Kottiyam · Kerala University',
    body: 'Bachelor of Computer Applications. Alongside coursework I built MERN and Flutter projects and earned certs in Full Stack Development and Cyber Security.',
  },
  {
    when: '2019 — 2021',
    title: 'Higher Secondary (Plus Two)',
    company: 'Vivekananda Higher Secondary School, Poredom',
    body: 'Completed higher secondary education with a strong foundation in academics and preparation for higher studies.',
  }
];

export const SOCIALS = [
  { label: 'github', href: 'https://github.com/albin12-eh' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/albin-johnson-886809307/' },
];

export const EMAIL = 'albinjohnson913@gmail.com';
export const PHONE = '+91 62823 55721';
