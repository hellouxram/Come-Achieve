/**
 * Business facts and shared copy. Source: live site (audited 7 Dec 2026).
 * Branding-board names, emails, phone numbers and certificate IDs are mockup
 * placeholders and are intentionally NOT used anywhere.
 */

export const site = {
  name: 'Come Achieve',
  shortName: 'CA',
  descriptor: 'IT Training & Career Development',
  /** Aspirational brand line from the approved board. Not a placement promise. */
  brandLine: 'Learn. Skill. Get Hired.',
  url: 'https://come-achieve.netlify.app',
  defaultTitle: 'Come Achieve | IT Training & Career Development in Hyderabad',
  defaultDescription:
    'Build industry-ready IT skills with Come Achieve. IT training, a non-IT to IT bridge program, hands-on projects, certification preparation and dedicated job assistance in Hyderabad.',
  contact: {
    phones: [
      { display: '+91 91212 90393', href: 'tel:+919121290393' },
      { display: '+91 95733 78377', href: 'tel:+919573378377' },
    ],
    email: 'comeachieve@gmail.com',
    location: 'Hyderabad, India',
    // PENDING: street address, office hours and WhatsApp number were not
    // published on the live site. Add them here once verified.
  },
  // Live site lists LinkedIn, Instagram, YouTube and Facebook as "coming soon"
  // with no URLs. Add real profile URLs here and the footer renders them.
  social: [] as { label: string; href: string }[],
} as const;

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Courses', to: '/courses' },
  { label: 'Job Assistance', to: '/job-assistance' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const;

export const pillars = [
  {
    title: 'IT Training',
    icon: '/brand/icons/it-training.svg',
    body: 'Industry-focused programs with a curriculum shaped around what IT teams use today.',
  },
  {
    title: 'Job Assistance',
    icon: '/brand/icons/job-assistance.svg',
    body: 'Resume, LinkedIn, mock interviews and job search support once you finish training.',
  },
  {
    title: 'Career Growth',
    icon: '/brand/icons/career-growth.svg',
    body: 'Free career counselling to help you pick a domain that fits your background and goals.',
  },
  {
    title: 'In-Demand Skills',
    icon: '/brand/icons/in-demand-skills.svg',
    body: 'Data, cloud, AI, security, testing and development, practised on hands-on projects.',
  },
] as const;

/** "Your Journey With Come Achieve" from the live home page. */
export const journey = [
  { title: 'Career counselling', body: 'Talk through your background, interests and goals with our career team to find the right direction.' },
  { title: 'Skill assessment', body: 'Understand your current strengths and gaps so your learning plan starts at the right level.' },
  { title: 'Foundation training', body: 'Build the core IT fundamentals every role depends on, explained step by step.' },
  { title: 'Domain specialisation', body: 'Go deep in your chosen domain: data, cloud, development, security, testing and more.' },
  { title: 'Hands-on projects', body: 'Apply what you learn to practical projects and real-world scenarios.' },
  { title: 'Certification preparation', body: 'Structured preparation for the industry certifications relevant to your path.' },
  { title: 'Resume & interview preparation', body: 'Craft a strong resume and LinkedIn profile, then practise with mock interviews.' },
  { title: 'Job assistance', body: 'Dedicated support with job search, applications and interview readiness.' },
] as const;

/** Grouped into the four stages the brief asks for. */
export const journeyStages = [
  { label: 'Choose your path', steps: [0, 1] },
  { label: 'Build skills', steps: [2, 3, 4] },
  { label: 'Prepare for opportunities', steps: [5, 6] },
  { label: 'Get career support', steps: [7] },
] as const;

export const jobServices = [
  { title: 'Resume preparation', body: 'Build a resume that highlights your projects and skills.' },
  { title: 'LinkedIn profile guidance', body: 'Make your profile visible to recruiters.' },
  { title: 'Interview preparation', body: 'Technical and HR questions for your target role.' },
  { title: 'Mock interviews', body: 'Practise with feedback before the real thing.' },
  { title: 'Job search guidance', body: 'Where to look, and how to spot the right openings.' },
  { title: 'Career counselling', body: 'Ongoing guidance as your goals evolve.' },
  { title: 'Application support', body: 'Help tailoring applications for each role.' },
  { title: 'Interview readiness', body: 'Walk into every interview prepared and confident.' },
] as const;

export const jobAssistanceDisclaimer =
  'Every learner who completes a program gets placement support. This is help with your job search, not an employment guarantee. Hiring decisions are made by employers.';

export const differentiators = [
  { title: 'Non-IT to IT transition support', body: 'A structured bridge program built for people with no technical background.' },
  { title: 'Industry-relevant curriculum', body: 'Skills and tools that IT teams hire for today.' },
  { title: 'Real-time projects', body: 'Practical scenarios that mirror on-the-job tasks.' },
  { title: 'Hands-on learning', body: 'Labs and exercises in every module, not just theory.' },
  { title: 'One-to-one mentorship', body: 'Personal guidance when you get stuck or need direction.' },
  { title: 'Certification preparation', body: 'Focused prep for cloud, data, security and more.' },
] as const;

export const audiences = [
  { title: 'Non-IT professionals', body: 'Build your IT foundation step by step and move into technology with practical, job-oriented training.' },
  { title: 'College students', body: 'Add industry skills and projects to your degree so you graduate ready for campus and off-campus hiring.' },
  { title: 'Fresh graduates', body: 'Turn your degree into a job-ready profile with focused training, a portfolio and interview practice.' },
  { title: 'IT professionals', body: 'Move into data, cloud, DevOps, security or AI with structured training and certification prep.' },
  { title: 'Career switchers & returners', body: 'Returning after a break or changing direction? Get a clear roadmap and support at every step.' },
  { title: 'Professionals looking to upskill', body: 'Stay relevant with Generative AI, modern data platforms and in-demand tools alongside your job.' },
] as const;

export const bridgeSteps = [
  'Computer fundamentals',
  'SQL & Python basics',
  'Cloud fundamentals',
  'Git & version control',
  'Communication skills',
  'Interview preparation',
  'Domain specialisation',
  'Hands-on projects',
  'Certification preparation',
  'Job assistance',
] as const;

export const certificationNote =
  'Come Achieve provides certification preparation. Exams are conducted by the respective certification providers; Come Achieve is not an official partner or certification provider.';

export const faculty = [
  {
    id: 'rohithsreeram',
    name: 'Rohithsreeram',
    expertise: ['Data & AI', 'Cyber Security'],
    certifications: ['Certified Data and AI Engineer', 'Certified Security Engineer (Cisco)'],
  },
  {
    id: 'sandeep-kasaram',
    name: 'Sandeep Kasaram',
    expertise: ['Data & AI', 'Data Engineering', 'Databricks'],
    certifications: ['Certified Data and AI Engineer', 'Certified Databricks Data Engineer'],
  },
] as const;

/**
 * Real, consented learner testimonials only. The live site shows placeholders
 * marked "Sample", so this is empty and the section does not render.
 */
export const testimonials: { quote: string; name: string; program: string; outcome?: string }[] = [];

/**
 * Learner photography. None supplied yet, so the hero uses a brand
 * illustration instead of a stock "student". Add a licensed or consented
 * image here (e.g. { src: '/images/hero.webp', alt: '...' }) to switch it on.
 */
export const heroImage: { src: string; alt: string; width: number; height: number } | null = null;
