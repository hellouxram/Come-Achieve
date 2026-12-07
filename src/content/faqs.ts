import type { Faq } from './courses';
import { site } from './site';

/** Source: live site /faq (audited 7 Dec 2026). */
export const faqGroups: { id: string; title: string; items: Faq[] }[] = [
  {
    id: 'programs',
    title: 'Programs & eligibility',
    items: [
      {
        question: 'Who can join the programs?',
        answer:
          'College students, fresh graduates, working IT professionals, non-IT professionals, career switchers and career returners. Your counsellor will recommend a starting point based on your background.',
      },
      {
        question: 'Can a non-IT professional learn IT?',
        answer:
          'Yes. Our Non-IT to IT Bridge Program is designed for people from commerce, arts, science and other non-technical backgrounds, starting from computer fundamentals.',
      },
      {
        question: 'Do I need programming experience?',
        answer:
          'No. Beginner programs start from the basics. Some advanced programs, such as Generative AI, expect Python fundamentals, which you can build with us first.',
      },
      {
        question: 'How does the non-IT to IT program work?',
        answer:
          'You progress through computer fundamentals, SQL and Python basics, cloud fundamentals, Git and communication skills, then choose a domain to specialise in, build hands-on projects, prepare for certification and receive job assistance.',
      },
      {
        question: 'Can working professionals join?',
        answer:
          'Yes. Talk to our career team about batch timings that work around your job. Options are shared during counselling.',
      },
      {
        question: 'How can I choose the right IT domain?',
        answer:
          'Book a free career counselling session. We look at your background, interests and goals, and help you compare domains before you commit.',
      },
    ],
  },
  {
    id: 'schedule-fees',
    title: 'Schedule & fees',
    items: [
      {
        question: 'How long are the programs and when do batches start?',
        answer:
          'Duration and batch timings are shared during your free counselling session, based on the current schedule and your availability.',
      },
      {
        question: 'What are the fees?',
        // Fees are not published on the live site. Keep this answer factual until they are.
        answer:
          'Fees aren’t listed on the website yet. Call us or send an enquiry and the career team will share current fees for the program you’re interested in.',
      },
    ],
  },
  {
    id: 'projects',
    title: 'Projects & certification',
    items: [
      {
        question: 'Are projects included?',
        answer:
          'Yes. Every program includes hands-on projects based on real-world scenarios, so you have work to show employers.',
      },
      {
        question: 'Do you provide certification preparation?',
        answer:
          'Yes. We prepare you for relevant industry certifications such as cloud, data, security and DevOps exams. Certification exams are conducted by the respective providers; Come Achieve provides the preparation.',
      },
      {
        question: 'Do you provide interview preparation?',
        answer:
          'Yes. Resume building, LinkedIn guidance, technical and HR interview preparation, and mock interviews are part of every program.',
      },
    ],
  },
  {
    id: 'job-assistance',
    title: 'Job assistance',
    items: [
      {
        question: 'What does 100% job assistance mean?',
        answer:
          'Every learner who completes their program receives dedicated placement support. It is help with your job search, not a guarantee of employment, since hiring decisions are made by employers.',
      },
      {
        question: 'How does job assistance work?',
        answer:
          'Our team helps with your resume and LinkedIn profile, runs mock interviews, guides your job search and applications, and supports your interview readiness until you are prepared for the market.',
      },
    ],
  },
  {
    id: 'enrolment',
    title: 'Enrolment & contact',
    items: [
      {
        question: 'How do I enrol?',
        answer:
          'Send an enquiry or call us. Your first counselling session is free, and the career team will take you through programs, batch timings and next steps.',
      },
      {
        question: 'How can I contact the institute?',
        answer: `Call ${site.contact.phones.map((p) => p.display).join(' or ')}, email ${site.contact.email}, or send an enquiry through the contact form. We are based in ${site.contact.location}.`,
      },
    ],
  },
];

/** Short list for the home page. */
export const homeFaqs: Faq[] = [
  faqGroups[0].items[0],
  faqGroups[0].items[1],
  faqGroups[0].items[4],
  faqGroups[1].items[0],
  faqGroups[1].items[1],
  faqGroups[3].items[0],
  faqGroups[4].items[0],
];
