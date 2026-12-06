export type GoalId = 'study' | 'work' | 'pr' | 'family' | 'visit' | 'business' | 'refusal';

export const goals: { id: GoalId; label: string; description: string }[] = [
  { id: 'study', label: 'Study', description: 'Study permits, admissions and post-study work planning.' },
  { id: 'work', label: 'Work', description: 'Employer-backed and open work permits.' },
  { id: 'pr', label: 'Permanent residence', description: 'Express Entry, provincial nomination and other PR routes.' },
  { id: 'family', label: 'Family', description: 'Sponsor a spouse, partner, child, parent or grandparent.' },
  { id: 'visit', label: 'Visit', description: 'Visitor visas and long-stay visits for parents and grandparents.' },
  { id: 'business', label: 'Business', description: 'Start-up and entrepreneur pathways.' },
  { id: 'refusal', label: 'Refusals & appeals', description: 'Understand a refusal, get your notes, and plan next steps.' },
];
