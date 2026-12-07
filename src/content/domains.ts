/** Career domains. Source: live site /career-paths (audited 7 Dec 2026). */

export interface Domain {
  id: string;
  title: string;
  summary: string;
  description: string;
  roles: string[];
  skills: string[];
  tools: string[];
  /** Program ids that prepare for this domain. Empty = counselling only. */
  programIds: string[];
}

export const domains: Domain[] = [
  {
    id: 'software-development',
    title: 'Software Development',
    summary: 'Design, build and ship the applications people use every day.',
    description:
      'Software developers turn ideas into working products: web apps, APIs and business systems. It suits people who enjoy logical problem solving and seeing their work come to life.',
    roles: ['Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'Java Developer', 'Python Developer', '.NET Developer'],
    skills: ['Programming fundamentals', 'Web development', 'APIs & databases', 'Version control', 'Debugging & testing'],
    tools: ['HTML/CSS', 'JavaScript', 'React', 'Java', 'Python', 'SQL', 'Git'],
    programIds: ['full-stack-development'],
  },
  {
    id: 'data-and-ai',
    title: 'Data & AI',
    summary: 'Turn raw data into insight, and insight into intelligent systems.',
    description:
      'Data and AI roles collect, clean, analyse and model data to help organisations decide better and automate work. A good fit if you like numbers, patterns and asking “why?”.',
    roles: ['Data Analyst', 'Data Scientist', 'AI/ML Engineer', 'Data Engineer', 'Generative AI Engineer', 'Databricks Developer', 'BigQuery Specialist'],
    skills: ['SQL & data modelling', 'Python for data', 'Statistics', 'Machine learning', 'Data pipelines'],
    tools: ['SQL', 'Python', 'Pandas', 'Databricks', 'Apache Spark', 'BigQuery', 'Power BI'],
    programIds: ['data-and-ai', 'generative-ai'],
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    summary: 'Run modern applications on AWS, Azure and Google Cloud.',
    description:
      'Cloud professionals design, deploy and manage the infrastructure behind modern software. Almost every IT team now works with at least one major cloud platform.',
    roles: ['AWS', 'Microsoft Azure', 'Google Cloud Platform', 'Cloud Engineer', 'Cloud Architect', 'DevOps Engineer'],
    skills: ['Cloud fundamentals', 'Compute, storage & networking', 'Identity & access', 'Cost awareness', 'Infrastructure as code'],
    tools: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Linux', 'Terraform'],
    programIds: ['cloud-and-devops'],
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security',
    summary: 'Protect systems, networks and data from real-world threats.',
    description:
      'Security teams monitor, detect and respond to threats, and build systems that are secure by design. It rewards curiosity, attention to detail and calm under pressure.',
    roles: ['Security Analyst', 'SOC Analyst', 'Penetration Tester', 'Security Engineer', 'IAM Specialist', 'Network Security'],
    skills: ['Networking fundamentals', 'Threat detection', 'Incident response', 'Identity & access management', 'Security tooling'],
    tools: ['Linux', 'Wireshark', 'SIEM tools', 'Firewalls', 'Cisco networking'],
    programIds: ['cyber-security'],
  },
  {
    id: 'devops-and-sre',
    title: 'DevOps & SRE',
    summary: 'Automate delivery and keep production fast and reliable.',
    description:
      'DevOps and Site Reliability Engineers connect development and operations, automating builds, deployments and monitoring so software ships quickly and stays up.',
    roles: ['DevOps Engineer', 'Site Reliability Engineer', 'CI/CD Specialist', 'Infrastructure Engineer', 'Automation Engineer', 'Kubernetes', 'Terraform'],
    skills: ['Linux & scripting', 'CI/CD pipelines', 'Containers', 'Infrastructure as code', 'Monitoring & reliability'],
    tools: ['Git', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitHub Actions'],
    programIds: ['cloud-and-devops'],
  },
  {
    id: 'it-support-and-infrastructure',
    title: 'IT Support & Infrastructure',
    summary: 'Keep an organisation’s systems, networks and people running.',
    description:
      'Infrastructure and support roles look after servers, networks, databases and end-user systems. It is one of the most accessible entry points into IT.',
    roles: ['System Administrator', 'IT Support Engineer', 'Network Engineer', 'Database Administrator', 'IT Operations'],
    skills: ['Operating systems', 'Networking basics', 'Troubleshooting', 'Databases', 'Service management'],
    tools: ['Windows Server', 'Linux', 'Active Directory', 'SQL', 'Ticketing tools'],
    programIds: [],
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence',
    summary: 'Build the dashboards and reports that businesses run on.',
    description:
      'BI professionals translate business questions into data, dashboards and clear recommendations. A great bridge role for people coming from commerce, finance or operations.',
    roles: ['Business Analyst', 'Data Analyst', 'Power BI Developer', 'Tableau Developer', 'Product Analyst'],
    skills: ['Requirements gathering', 'SQL', 'Data visualisation', 'KPIs & reporting', 'Storytelling with data'],
    tools: ['Excel', 'SQL', 'Power BI', 'Tableau'],
    programIds: ['business-intelligence'],
  },
  {
    id: 'testing-and-qa',
    title: 'Testing & QA',
    summary: 'Make sure software works before it reaches users.',
    description:
      'Quality engineers plan, automate and run tests so releases are reliable. Manual testing is a common first step into IT; automation opens the next level.',
    roles: ['QA Engineer', 'Automation Tester', 'Manual Tester', 'Performance Tester', 'Test Lead'],
    skills: ['Testing fundamentals', 'Test case design', 'Test automation', 'API testing', 'Defect tracking'],
    tools: ['Selenium', 'Playwright', 'Postman', 'JMeter', 'Jira'],
    programIds: ['testing-and-qa'],
  },
  {
    id: 'product-and-project-management',
    title: 'Product & Project Management',
    summary: 'Lead teams, plan delivery and shape what gets built.',
    description:
      'Product and project roles sit between business and technology: planning work, prioritising features and keeping teams aligned. Domain and people skills matter as much as tech.',
    roles: ['Product Manager', 'Project Manager', 'Scrum Master', 'IT Consultant', 'Agile Coach'],
    skills: ['Agile & Scrum', 'Stakeholder management', 'Roadmapping', 'Estimation & planning', 'Communication'],
    tools: ['Jira', 'Confluence', 'Miro', 'Excel'],
    programIds: [],
  },
  {
    id: 'emerging-technologies',
    title: 'Emerging Technologies',
    summary: 'Explore Generative AI, automation and the next wave of tech.',
    description:
      'New technologies are creating new roles every year. Explore automation, AI-powered tools and platforms that let you build faster with less code.',
    roles: ['RPA Developer', 'Blockchain Developer', 'IoT Developer', 'AR/VR Developer', 'Low Code / No Code', 'Generative AI', 'Prompt Engineering'],
    skills: ['Automation thinking', 'AI tools & prompting', 'APIs & integrations', 'Rapid prototyping'],
    tools: ['LLM APIs', 'Prompt engineering', 'Low-code platforms', 'Python'],
    programIds: ['generative-ai'],
  },
];

export function getDomain(id: string | undefined): Domain | undefined {
  return domains.find((d) => d.id === id);
}

export function domainMatches(d: Domain, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [d.title, d.summary, ...d.roles, ...d.skills, ...d.tools].some((s) => s.toLowerCase().includes(q));
}
