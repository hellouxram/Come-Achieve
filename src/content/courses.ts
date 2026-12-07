/**
 * Program catalogue.
 * Source: live site https://come-achieve.netlify.app (audited 7 Dec 2026).
 * Every field below was published on the live site. Nothing here is invented.
 *
 * PENDING (business input needed, so deliberately not shown as facts):
 *  - duration    : live site says "Duration on request" / shared during counselling
 *  - fees        : not published
 *  - mode        : classroom / online / hybrid not published
 * Fill `duration`, `fees` or `mode` per course once confirmed and the UI shows them.
 */

export type Level = 'Beginner' | 'Beginner to Intermediate' | 'Intermediate';

export interface Faq {
  question: string;
  answer: string;
}

export interface Course {
  id: string;
  title: string;
  domainId?: string;
  summary: string;
  description: string;
  level: Level;
  technologies: string[];
  projects: string[];
  certificationPrep: string[];
  careerRoles: string[];
  audience: string[];
  prerequisites: string[];
  curriculum: { title: string; topics: string[] }[];
  faqs: Faq[];
  /** Verified values only. Leave undefined until confirmed by the business. */
  duration?: string;
  fees?: string;
  mode?: string;
}

const scheduleFaq: Faq = {
  question: 'How long is the program and when are the batches?',
  answer:
    'Duration and batch timings are shared during your free counselling session, based on the current schedule and your availability.',
};

const jobAssistanceFaq: Faq = {
  question: 'Is job assistance included?',
  answer:
    'Yes. Every program includes 100% job assistance: resume preparation, LinkedIn guidance, mock interviews and job search support. It is dedicated support, not a guarantee of employment; hiring decisions are made by employers.',
};

export const courses: Course[] = [
  {
    id: 'non-it-to-it',
    title: 'Non-IT to IT Bridge Program',
    summary: 'A step-by-step path into technology for people from non-IT backgrounds.',
    description:
      'Start from computer fundamentals and build up to SQL, Python, cloud basics and Git. Then choose a domain to specialise in, build projects and prepare for interviews with dedicated support.',
    level: 'Beginner',
    technologies: ['Computer fundamentals', 'SQL', 'Python', 'Cloud basics', 'Git & GitHub'],
    projects: [
      'Personal portfolio website',
      'Sales data analysis with SQL',
      'Automating a daily task with Python',
    ],
    certificationPrep: ['Cloud fundamentals certifications'],
    careerRoles: ['Data Analyst', 'QA Engineer', 'IT Support Engineer', 'Junior Developer'],
    audience: [
      'Graduates from commerce, arts, science or other non-IT streams',
      'Working professionals moving into IT',
      'Career returners',
    ],
    prerequisites: ['Basic computer usage', 'No programming experience needed'],
    curriculum: [
      { title: 'Computer fundamentals', topics: ['How computers and the internet work', 'Operating systems & files', 'Productivity tools'] },
      { title: 'SQL & Python basics', topics: ['Querying data with SQL', 'Python syntax, logic and functions', 'Working with files and data'] },
      { title: 'Cloud fundamentals', topics: ['What the cloud is and why it matters', 'Core services on a major cloud platform'] },
      { title: 'Git & version control', topics: ['Git basics', 'Collaborating on GitHub'] },
      { title: 'Communication skills', topics: ['Workplace communication', 'Presenting your work'] },
      { title: 'Domain specialisation', topics: ['Choose a track: data, testing, development, cloud or support', 'Guided hands-on projects'] },
    ],
    faqs: [
      {
        question: 'I have never written code. Can I join?',
        answer: 'Yes. The program starts from fundamentals and assumes no programming background.',
      },
      scheduleFaq,
      jobAssistanceFaq,
    ],
  },
  {
    id: 'full-stack-development',
    title: 'Full Stack Development',
    domainId: 'software-development',
    summary: 'Build complete web applications, from interface to database.',
    description:
      'Learn frontend and backend development together (HTML, CSS, JavaScript, React, APIs and databases) and ship full-stack projects you can show employers.',
    level: 'Beginner to Intermediate',
    technologies: ['HTML & CSS', 'JavaScript', 'React', 'Node.js', 'Java or Python', 'SQL', 'Git'],
    projects: ['Responsive business website', 'Task manager app with authentication', 'REST API with a database'],
    certificationPrep: ['Programming language certifications'],
    careerRoles: ['Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'Java Developer', 'Python Developer'],
    audience: [
      'Students and fresh graduates',
      'Non-IT learners who completed fundamentals',
      'Professionals moving into development',
    ],
    prerequisites: ['Comfort using a computer', 'Logical thinking, no prior coding required'],
    curriculum: [
      { title: 'Web foundations', topics: ['HTML semantics', 'Modern CSS & responsive layouts', 'Accessibility basics'] },
      { title: 'JavaScript', topics: ['Core language', 'DOM & events', 'Async programming & APIs'] },
      { title: 'Frontend with React', topics: ['Components & state', 'Routing & forms', 'Consuming APIs'] },
      { title: 'Backend development', topics: ['REST APIs', 'Authentication', 'Working with SQL databases'] },
      { title: 'Engineering practices', topics: ['Git workflows', 'Testing basics', 'Deployment'] },
    ],
    faqs: [scheduleFaq, jobAssistanceFaq],
  },
  {
    id: 'data-and-ai',
    title: 'Data & AI Engineering',
    domainId: 'data-and-ai',
    summary: 'From SQL and Python to data pipelines, ML and Databricks.',
    description:
      'Build a strong data foundation with SQL and Python, then move into analytics, data engineering on Databricks and Spark, and machine learning fundamentals.',
    level: 'Beginner to Intermediate',
    technologies: ['SQL', 'Python', 'Pandas', 'Apache Spark', 'Databricks', 'BigQuery', 'Machine learning basics'],
    projects: ['Customer churn analysis', 'Batch data pipeline on Databricks', 'Sales forecasting model'],
    certificationPrep: ['Databricks certifications', 'Cloud data certifications (Azure, AWS, Google Cloud)'],
    careerRoles: ['Data Analyst', 'Data Engineer', 'Data Scientist', 'AI/ML Engineer', 'Databricks Developer'],
    audience: [
      'Graduates who enjoy numbers and logic',
      'Analysts moving into engineering',
      'Non-IT learners after the bridge program',
    ],
    prerequisites: ['Basic maths', 'No prior programming required'],
    curriculum: [
      { title: 'Data foundations', topics: ['Relational databases', 'SQL from basics to window functions', 'Data modelling'] },
      { title: 'Python for data', topics: ['Python essentials', 'Pandas & NumPy', 'Data cleaning & visualisation'] },
      { title: 'Data engineering', topics: ['ETL/ELT concepts', 'Apache Spark', 'Databricks lakehouse'] },
      { title: 'Machine learning', topics: ['Supervised & unsupervised learning', 'Model evaluation', 'Intro to AI applications'] },
      { title: 'Capstone', topics: ['End-to-end data project', 'Presenting insights'] },
    ],
    faqs: [scheduleFaq, jobAssistanceFaq],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    domainId: 'data-and-ai',
    summary: 'Build practical applications with large language models.',
    description:
      'Understand how generative AI works and learn to build with it: prompt engineering, LLM APIs, retrieval-augmented generation and responsible AI practices.',
    level: 'Intermediate',
    technologies: ['Python', 'LLM APIs', 'Prompt engineering', 'Embeddings & vector search', 'RAG'],
    projects: ['Document Q&A assistant', 'AI-powered content summariser', 'Prompt library for a business workflow'],
    certificationPrep: ['Cloud AI fundamentals certifications'],
    careerRoles: ['Generative AI Engineer', 'AI/ML Engineer', 'Prompt Engineer'],
    audience: ['Developers and data professionals', 'Learners who completed Python fundamentals'],
    prerequisites: ['Python basics'],
    curriculum: [
      { title: 'How generative AI works', topics: ['LLMs in plain language', 'Capabilities and limits'] },
      { title: 'Prompt engineering', topics: ['Prompt patterns', 'Evaluation & iteration'] },
      { title: 'Building with LLM APIs', topics: ['API basics', 'Structured outputs', 'Tool use'] },
      { title: 'Retrieval-augmented generation', topics: ['Embeddings', 'Vector search', 'Grounded answers'] },
      { title: 'Responsible AI', topics: ['Safety, privacy & bias', 'Human review'] },
    ],
    faqs: [scheduleFaq, jobAssistanceFaq],
  },
  {
    id: 'cloud-and-devops',
    title: 'Cloud & DevOps',
    domainId: 'cloud-computing',
    summary: 'Deploy, automate and operate systems on the cloud.',
    description:
      'Learn Linux, cloud platforms and the DevOps toolchain (containers, CI/CD, Kubernetes and Terraform) with hands-on labs that mirror real engineering work.',
    level: 'Beginner to Intermediate',
    technologies: ['Linux', 'AWS / Azure / GCP', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Git'],
    projects: ['Deploy a web app to the cloud', 'CI/CD pipeline with automated tests', 'Infrastructure as code with Terraform'],
    certificationPrep: [
      'AWS certifications',
      'Microsoft Azure certifications',
      'Google Cloud certifications',
      'Kubernetes & Terraform certifications',
    ],
    careerRoles: ['Cloud Engineer', 'DevOps Engineer', 'Site Reliability Engineer', 'Infrastructure Engineer'],
    audience: [
      'IT support and infrastructure professionals',
      'Developers moving into DevOps',
      'Graduates interested in cloud',
    ],
    prerequisites: ['Basic computer and networking knowledge'],
    curriculum: [
      { title: 'Linux & networking', topics: ['Linux command line', 'Shell scripting', 'Networking essentials'] },
      { title: 'Cloud platforms', topics: ['Compute, storage & networking', 'Identity & security', 'Cost basics'] },
      { title: 'Containers', topics: ['Docker', 'Kubernetes fundamentals'] },
      { title: 'Automation', topics: ['CI/CD pipelines', 'Infrastructure as code with Terraform'] },
      { title: 'Reliability', topics: ['Monitoring & logging', 'Incident basics'] },
    ],
    faqs: [scheduleFaq, jobAssistanceFaq],
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security',
    domainId: 'cyber-security',
    summary: 'Defend networks and systems with hands-on security skills.',
    description:
      'Build a foundation in networking and security, then practise threat detection, incident response and vulnerability assessment in lab environments.',
    level: 'Beginner to Intermediate',
    technologies: ['Networking', 'Linux', 'SIEM', 'Vulnerability scanning', 'Identity & access management'],
    projects: ['Home lab network hardening', 'SOC alert triage simulation', 'Vulnerability assessment report'],
    certificationPrep: ['Cisco certifications', 'Security fundamentals certifications'],
    careerRoles: ['Security Analyst', 'SOC Analyst', 'Security Engineer', 'IAM Specialist'],
    audience: ['IT support and networking professionals', 'Graduates interested in security'],
    prerequisites: ['Basic computer knowledge'],
    curriculum: [
      { title: 'Networking essentials', topics: ['TCP/IP', 'Routing & switching basics', 'Network devices'] },
      { title: 'Security foundations', topics: ['Threats & vulnerabilities', 'Security controls', 'Cryptography basics'] },
      { title: 'Security operations', topics: ['SIEM & log analysis', 'Incident response'] },
      { title: 'Offensive basics', topics: ['Vulnerability assessment', 'Ethical hacking concepts'] },
      { title: 'Identity & cloud security', topics: ['IAM', 'Securing cloud workloads'] },
    ],
    faqs: [scheduleFaq, jobAssistanceFaq],
  },
  {
    id: 'testing-and-qa',
    title: 'Software Testing & QA',
    domainId: 'testing-and-qa',
    summary: 'Manual and automation testing for reliable software.',
    description:
      'Learn how software is tested in real teams: test design, defect tracking, API testing and automation with modern frameworks.',
    level: 'Beginner',
    technologies: ['Manual testing', 'Selenium', 'Playwright', 'Postman', 'SQL', 'Jira'],
    projects: ['Test plan for an e-commerce site', 'Automated regression suite', 'API test collection'],
    certificationPrep: ['Software testing certifications'],
    careerRoles: ['QA Engineer', 'Manual Tester', 'Automation Tester', 'Performance Tester'],
    audience: ['Non-IT learners looking for an accessible entry role', 'Fresh graduates'],
    prerequisites: ['Attention to detail, no coding required to start'],
    curriculum: [
      { title: 'Testing fundamentals', topics: ['SDLC & STLC', 'Test types', 'Test case design'] },
      { title: 'Defect management', topics: ['Bug reporting', 'Working in Jira'] },
      { title: 'API & database testing', topics: ['Postman', 'SQL for testers'] },
      { title: 'Test automation', topics: ['Programming basics for testers', 'Selenium / Playwright', 'Frameworks & reports'] },
    ],
    faqs: [scheduleFaq, jobAssistanceFaq],
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence & Analytics',
    domainId: 'business-intelligence',
    summary: 'Excel, SQL, Power BI and Tableau for business decisions.',
    description:
      'Learn to answer business questions with data. Clean it, model it and present it through dashboards decision-makers actually use.',
    level: 'Beginner',
    technologies: ['Advanced Excel', 'SQL', 'Power BI', 'Tableau', 'Data storytelling'],
    projects: ['Sales performance dashboard', 'HR attrition analysis', 'KPI report for a retail business'],
    certificationPrep: ['Microsoft Power BI certification', 'Tableau certifications'],
    careerRoles: ['Business Analyst', 'Data Analyst', 'Power BI Developer', 'Tableau Developer', 'Product Analyst'],
    audience: ['Commerce, finance and operations professionals', 'Fresh graduates', 'Non-IT learners'],
    prerequisites: ['Basic Excel'],
    curriculum: [
      { title: 'Excel for analysis', topics: ['Formulas & lookups', 'Pivot tables', 'Cleaning data'] },
      { title: 'SQL for analysts', topics: ['Queries & joins', 'Aggregations'] },
      { title: 'Power BI', topics: ['Data modelling', 'DAX basics', 'Dashboards'] },
      { title: 'Tableau', topics: ['Visual analytics', 'Interactive dashboards'] },
      { title: 'Business analysis', topics: ['Requirements', 'KPIs', 'Presenting insights'] },
    ],
    faqs: [scheduleFaq, jobAssistanceFaq],
  },
];

export const levels: Level[] = ['Beginner', 'Beginner to Intermediate', 'Intermediate'];

export function getCourse(id: string | undefined): Course | undefined {
  return courses.find((c) => c.id === id);
}
