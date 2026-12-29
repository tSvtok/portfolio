export type Pastel = 'pink' | 'mint' | 'sun' | 'lav' | 'sky'

export const site = {
  name: 'Khadija El Haddad',
  shortName: 'Khadija',
  role: 'Full Stack Web Developer',
  sketchbook: "Khadija's Living Sketchbook",
  email: '01el.haddad.khadija@gmail.com',
  github: { label: 'github.com/tSvtok', url: 'https://github.com/tSvtok' },
  linkedin: { label: 'linkedin.com/in/khadijaelhaddad', url: 'https://linkedin.com/in/khadijaelhaddad' },
  photo: '/images/photo.svg',
  photoAlt: 'Hand-drawn doodle portrait: Khadija smiling behind her laptop',
} as const

export const bio = [
  "I'm a full-stack web developer training at YouCode in Safi, with a background in data science.",
  'I build responsive interfaces with Vue and Nuxt, write APIs in Python and Laravel, and ship them with Docker.',
]

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'B2' },
  { name: 'French', level: 'A2' },
]

export type ObjectKey = 'pencil' | 'eraser' | 'brush' | 'calculator' | 'gear' | 'scissors'

export interface SkillGroup {
  id: string
  index: string
  title: string
  color: Pastel
  object: ObjectKey
  blurb: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    color: 'pink',
    object: 'pencil',
    blurb: 'The pencils: the words I write code in.',
    items: ['html5', 'css3', 'javascript', 'typescript', 'php', 'python', 'sql', 'go'],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    color: 'mint',
    object: 'eraser',
    blurb: 'The eraser: I shape the page until it feels right.',
    items: ['vue.js', 'nuxt.js', 'tailwind-css', 'responsive-ui', 'components'],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend',
    color: 'lav',
    object: 'brush',
    blurb: 'The brush: APIs, models and server logic.',
    items: ['laravel', 'laravel-octane', 'php', 'rest-api', 'mvc', 'django-basics'],
  },
  {
    id: 'data',
    index: '04',
    title: 'Data',
    color: 'sky',
    object: 'calculator',
    blurb: 'The calculator: where the data lives.',
    items: ['postgresql', 'mysql', 'firebase'],
  },
  {
    id: 'devops',
    index: '05',
    title: 'DevOps & systems',
    color: 'sun',
    object: 'gear',
    blurb: 'The gears: servers, containers and deploys.',
    items: ['docker', 'git', 'github', 'aws', 'linode', 'hostinger', 'apache', 'nginx', 'frankenphp'],
  },
  {
    id: 'quality',
    index: '06',
    title: 'Quality & design',
    color: 'pink',
    object: 'scissors',
    blurb: 'The scissors: clean code and tidy visuals.',
    items: ['clean-code', 'oop', 'solid', 'pest', 'postman', 'openapi', 'figma', 'illustrator', 'indesign', 'canva'],
  },
]

export interface Project {
  id: 'yocode' | 'bssahty'
  name: string
  color: Pastel
  headline: string
  description: string
  highlights: string[]
  stack: string[]
  url: string
  linkLabel: string
}

export const projects: Project[] = [
  {
    id: 'yocode',
    name: 'youCode',
    color: 'pink',
    headline: 'Learner tracking and AI brief review',
    description:
      'A platform that tracks learners and helps trainers run brief reviews, with AI that analyzes and corrects the briefs.',
    highlights: ['Learner tracking', 'AI brief review'],
    stack: ['FastAPI', 'Vue', 'PostgreSQL', 'Docker'],
    url: 'https://github.com/tSvtok/yocode',
    linkLabel: 'github.com/tSvtok/yocode',
  },
  {
    id: 'bssahty',
    name: 'Bssahty',
    color: 'mint',
    headline: 'An athlete platform with live chat, a map and events',
    description:
      'A platform for athletes: talk in real time with live chat, find places on the map, and join sports events.',
    highlights: ['Live chat', 'Interactive map', 'Events'],
    stack: ['Laravel', 'Vue', 'PostgreSQL/PostGIS', 'Docker'],
    url: 'https://github.com/tSvtok/Bssahty',
    linkLabel: 'github.com/tSvtok/Bssahty',
  },
]

export interface JourneyStop {
  id: string
  period: string
  kind: 'experience' | 'education'
  role: string
  org: string
  place: string
  color: Pastel
  points: string[]
  stack: string[]
}

/** Chronological, from the first pencil stroke to today. */
export const journey: JourneyStop[] = [
  {
    id: 'bac',
    period: '2021',
    kind: 'education',
    role: 'Baccalaureate, Mathematical Sciences A',
    org: '',
    place: 'Tanger',
    color: 'sky',
    points: ['Where the journey starts: mathematics and problem solving.'],
    stack: [],
  },
  {
    id: 'licence',
    period: '2021 – 2024',
    kind: 'education',
    role: 'Licence in Data Science',
    org: 'UMP',
    place: 'Oujda',
    color: 'lav',
    points: ['Three years of data science, statistics and programming foundations.'],
    stack: [],
  },
  {
    id: 'dingtalk',
    period: 'Jun 2024 – Oct 2025',
    kind: 'experience',
    role: 'IT Support & Systems',
    org: 'DingTalk',
    place: 'China (hybrid)',
    color: 'mint',
    points: ['Technical support and systems work: Apache, Nginx, troubleshooting and cloud.'],
    stack: ['Apache', 'Nginx', 'Troubleshooting', 'Cloud'],
  },
  {
    id: 'youcode',
    period: '2025 – present',
    kind: 'education',
    role: 'Student',
    org: 'YouCode',
    place: 'Safi',
    color: 'pink',
    points: ['Full-stack training: build, ship and work as a team.'],
    stack: [],
  },
  {
    id: 'landmark',
    period: 'May 2026 – Jul 2026',
    kind: 'experience',
    role: 'Full-Stack Intern',
    org: 'Landmark Agency',
    place: 'Oujda',
    color: 'sun',
    points: ['Worked on AL ANDALOUS: stock management with an NLP chatbot.'],
    stack: [],
  },
  {
    id: 'tracx',
    period: 'Jul 2026 – Sep 2026',
    kind: 'experience',
    role: 'Full-Stack Intern',
    org: 'TracX',
    place: 'Casablanca',
    color: 'pink',
    points: ['Worked on CARGOVA, a freight platform that connects clients with carriers.'],
    stack: ['Python', 'TypeScript', 'Vue/Nuxt', 'Docker', 'AWS'],
  },
]

export const navLinks = [
  { href: '#about', label: "Who's writing", short: 'about' },
  { href: '#pencil-case', label: 'Pencil case', short: 'skills' },
  { href: '#things-i-built', label: 'Things I built', short: 'built' },
  { href: '#the-line-so-far', label: 'The line so far', short: 'line' },
  { href: '#note', label: 'Leave me a note', short: 'note' },
]
