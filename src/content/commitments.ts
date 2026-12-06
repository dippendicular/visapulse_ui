// Commitments, not claims (docs/04 §19). SPEC-QUESTION: client must confirm each before launch.
export const commitments = [
  { title: 'Fixed, transparent fees', body: 'You get a written quote before you pay. No hidden charges.' },
  { title: 'A licensed consultant on every file', body: 'Every application is reviewed and submitted by a CICC-licensed consultant.' },
  { title: 'Prompt responses', body: 'Every message gets a reply within our published response time.' },
  { title: 'Written refund policy', body: 'Our refund terms are in writing before you sign.' },
  { title: 'Client portal', body: 'Track your case, upload documents and message your consultant in one place.' },
  { title: 'Data-backed advice', body: 'Our advice is based on official rules and published data, each with its source and date.' },
] as const;
