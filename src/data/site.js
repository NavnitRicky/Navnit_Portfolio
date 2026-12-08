// Single source of truth for every fact on the site.
// Only verified facts live here — nothing invented, no guessed numbers.

export const person = {
  name: 'Navnit Kumar',
  firstName: 'Navnit',
  tagline: 'Not Just Writing Code. Building Things That Matter.',
  identity: 'NAVNIT — BEYOND THE CODE.',
  roles: ['Software Developer', 'Full-Stack Developer', 'Entrepreneur', 'Founder of PadhaiXpress', 'YouTube Content Creator'],
  roleLine: 'SOFTWARE DEVELOPER / ENTREPRENEUR / CREATOR',
  location: 'India',
  city: 'Vijayawada, Andhra Pradesh',
  status: 'Available for opportunities',
  email: '2300090359csitmdie@gmail.com',
  github: 'https://github.com/NavnitRicky',
  linkedin: 'https://www.linkedin.com/in/navnit-kumar-2b3564284/',
  youtube: 'https://www.youtube.com/@Navnit_Ricky',
  youtubeSubscribe: 'https://www.youtube.com/@Navnit_Ricky?sub_confirmation=1',
  resume: '/NavnitKumar.pdf',
  profilePhoto: '/images/navnit-profile.jpg',
  candidPhoto: '/images/navnit-candid.jpg',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'YouTube', href: '#youtube' },
  { label: 'Contact', href: '#contact' },
]

export const about = {
  label: '01 / THE PERSON BEHIND THE SCREEN',
  headline: 'Curious Mind. Builder\u2019s Mindset.',
  paragraphs: [
    'I\u2019m Navnit Kumar, a Computer Science and Information Technology student at KL University. I love building things from scratch, experimenting with technologies, solving real-world problems, and transforming ideas into products.',
    'My journey goes beyond programming. I\u2019ve explored entrepreneurship, product development, leadership, and content creation. I believe the best way to learn technology is to build something real with it.',
  ],
  education: {
    degree: 'B.Tech — Computer Science & Information Technology',
    university: 'KL University, Vijayawada',
    cgpa: '9.41/10',
    graduation: 'Expected Graduation: 2027',
  },
}

export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Vite', 'Tailwind CSS', 'Material UI'],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: ['Java', 'Node.js', 'Express.js', 'Spring Boot'],
  },
  {
    id: 'database',
    label: 'Database',
    skills: ['MongoDB', 'Supabase', 'MySQL'],
  },
  {
    id: 'tools',
    label: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker', 'Jenkins'],
  },
  {
    id: 'technologies',
    label: 'Technologies',
    skills: ['REST APIs', 'JWT Authentication', 'Razorpay Integration'],
  },
]

export const alsoToolkit = ['C', 'SQL', 'Python', 'Bootstrap', 'Cursor IDE', 'JUnit', 'DSA', 'OOP', 'DBMS', 'CI/CD', 'Agile']

export const experience = [
  {
    role: 'Frontend Developer Intern',
    company: 'Innovience Internship Platform',
    companyUrl: 'https://www.innovience.in/',
    period: 'July 2025 — September 2025',
    location: 'Remote',
    achievements: [
      'Built 20+ responsive React.js components.',
      'Integrated Supabase and REST APIs supporting 500+ active users.',
      'Implemented authentication and JWT session management.',
      'Reduced login issues by 60%.',
      'Improved frontend performance by 1.8×.',
      'Collaborated with a team of five developers.',
    ],
  },
]

export const projects = [
  {
    number: '01',
    title: 'Innovience',
    role: 'Frontend Developer — Team Contributor',
    kind: 'Flagship',
    url: 'https://www.innovience.in/',
    urlLabel: 'www.innovience.in',
    tagline: 'Internship · Skill Development · Live',
    liveLabel: 'Live at www.innovience.in',
    description:
      'Contributing as part of the team at Innovience — an internship and skill development platform offering paid, real-world project internships for students in AI, ML, and web development.',
    features: [
      'Built 20+ responsive React.js components',
      'Integrated Supabase and REST APIs',
      'Implemented authentication and JWT session management',
    ],
    tech: ['React.js', 'Supabase', 'REST APIs', 'JWT'],
    metrics: [
      { value: '20+', label: 'React components built' },
      { value: '500+', label: 'Active users supported' },
      { value: '60%', label: 'Fewer login issues' },
      { value: '1.8×', label: 'Faster page load' },
    ],
  },
  {
    number: '02',
    title: 'PadhaiXpress',
    role: 'Founder & Full-Stack Developer',
    kind: 'Live',
    url: 'https://padhaixpress.in',
    urlLabel: 'padhaixpress.in',
    tagline: 'Ed-tech · Student platform · Live',
    liveLabel: 'Live at padhaixpress.in',
    description:
      'An educational technology platform that makes student printing, educational resources, book resale, and mentorship more accessible.',
    features: [
      'PDF upload and online printing',
      'Book return and resale model',
      'Online educational repository',
      'Mentorship network',
      'Campus ambassador system',
      'Razorpay payments',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Supabase', 'Razorpay'],
    metrics: [
      { value: '15+', label: 'REST APIs built' },
      { value: '2,500+', label: 'Book orders' },
      { value: '₹3 lakh+', label: 'Sales in a semester' },
      { value: 'JWT + Bcrypt', label: 'Role-based access' },
    ],
  },
  {
    number: '03',
    title: 'Roommitra',
    role: 'Concept',
    kind: 'Concept',
    url: null,
    description:
      'A student accommodation discovery platform concept designed to help students find rooms and connect with potential roommates.',
    features: ['Room discovery for students', 'Roommate matching'],
    tech: ['React.js', 'Supabase'],
    metrics: [],
  },
  {
    number: '04',
    title: 'Hospital Management System',
    role: 'Full-Stack Developer',
    kind: 'Open Source',
    url: 'https://github.com/NavnitRicky/HospitalManagement',
    urlLabel: 'GitHub Repository',
    description:
      'A full-stack hospital management application designed to manage patient information and hospital operations.',
    features: ['Patient information management', 'Hospital operations'],
    tech: ['Java', 'Spring Boot', 'MySQL', 'React.js'],
    metrics: [],
  },
  {
    number: '05',
    title: 'AI Personal Agent',
    role: 'Personal Project',
    kind: 'In Progress',
    url: 'https://github.com/NavnitRicky/AI-personal-Agent',
    urlLabel: 'GitHub Repository',
    description:
      'A personal voice AI assistant I am building now. Talk to it, it transcribes your voice, answers with Groq, and speaks the reply back — and it remembers, only with your approval.',
    features: [
      'Voice chat — Groq Whisper transcription and GPT-OSS answers',
      'Spoken replies with the browser voice, or text-only mode',
      'Memory that saves only with your approval (Supabase)',
      'Browser automation agent for research tasks (Playwright)',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'Groq', 'Supabase', 'Electron'],
    metrics: [],
  },
]

export const leadership = [
  {
    title: 'Founder of PadhaiXpress',
    detail: 'Built an ed-tech platform serving students with printing, books, and mentorship.',
  },
  {
    title: 'Head Member, Startup Society',
    detail: 'Leading the entrepreneurship community at KL University.',
  },
  {
    title: 'Team Leader, Pathway Innovators',
    detail: 'Leading a team building products and ideas together.',
  },
  {
    title: 'Organizer, CODE4CHANGE Hackathon',
    detail: 'Core team member of a two-day national hackathon with 400+ participants.',
  },
  {
    title: 'First-Year Academic Topper',
    detail: 'Ranked first among approximately 5,000 students at KL University.',
  },
  {
    title: 'Social Internship Program',
    detail: '2023–2024 — community work beyond the classroom.',
  },
]

export const youtube = {
  label: '06 / BEHIND THE CAMERA',
  headline: 'Life Beyond the Screen.',
  channel: 'Navnit Ricky',
  // Real channel description, from the channel page.
  channelDescription:
    'Technology Made Simple. Tech Reviews & Gadgets, Electronics Unboxing, YouTube Tips & Monetisation — plus college life.',
  description:
    'Technology, college life, experiments, everyday experiences, and the journey of building something meaningful. I also share my life and creativity through YouTube.',
}

export const milestones = [
  { value: '9.41/10', label: 'CGPA — B.Tech CSE & IT' },
  { value: '1st', label: 'First-year academic topper' },
  { value: '400+', label: 'DSA problems solved on CodeChef & LeetCode' },
  { value: '400+', label: 'Participants at CODE4CHANGE Hackathon' },
  { value: 'MongoDB', label: 'Certified Associate Developer' },
  { value: '2023–24', label: 'Social Internship Program completed' },
  { value: 'B.Tech', label: 'Computer Science & IT, KL University' },
  { value: 'Startup Society', label: 'Head Member & leadership' },
]

export const contact = {
  label: '08 / WHAT\u2019S NEXT?',
  headline: 'Good ideas start with a conversation.',
  text: 'Have an interesting project, opportunity, or idea? Let\u2019s connect and create something meaningful.',
}
