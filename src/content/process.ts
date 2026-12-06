// SPEC-QUESTION: confirm step wording and typical durations with the client before launch.
export const processSteps = [
  { title: 'Assessment', gets: 'A written assessment of your eligible routes, with risks.', provides: 'Education, work, language and family details.' },
  { title: 'Strategy', gets: 'A recommended pathway, a timeline and a fixed-fee quote.', provides: 'Your goals, budget and preferred timeline.' },
  { title: 'Documentation', gets: 'A tailored checklist and a review of every document.', provides: 'Documents, uploaded securely to your client portal.' },
  { title: 'Submission', gets: 'A licensed consultant prepares and submits your application.', provides: 'Final review and signatures.' },
  { title: 'Decision & settlement', gets: 'Updates until a decision, then pre-arrival guidance.', provides: 'Any requests from the visa office (biometrics, medicals).' },
] as const;
