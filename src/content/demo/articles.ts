// TODO_CLIENT: demo articles — replace with real, sourced guides and news before launch.
export interface Article {
  slug: string; kind: 'guide' | 'news'; title: string; excerpt: string; date: string; readMins: number; tags: string[];
  sections: { heading: string; body: string[] }[];
}

const s = (heading: string, ...body: string[]) => ({ heading, body });

export const articles: Article[] = [
  { slug: 'express-entry-step-by-step', kind: 'guide', title: 'Express Entry: a step-by-step guide', excerpt: 'How the profile, draws and invitation process work, and what to prepare before you start.', date: '2026-11-20', readMins: 9, tags: ['Express Entry', 'PR'],
    sections: [s('Who Express Entry is for', 'Sample paragraph explaining the three federal programs managed through Express Entry and who typically qualifies.'), s('Before you create a profile', 'Sample paragraph on language tests, educational credential assessment and gathering work-experience letters.'), s('After an invitation', 'Sample paragraph on the 60-day application window, medicals, police certificates and proof of funds.')] },
  { slug: 'study-permit-checklist-guide', kind: 'guide', title: 'Study permits: building a strong application', excerpt: 'Choosing a programme, proving funds and writing a clear study plan.', date: '2026-11-05', readMins: 7, tags: ['Study'],
    sections: [s('Choosing a programme', 'Sample paragraph on designated learning institutions and programme fit.'), s('Showing you can pay', 'Sample paragraph on tuition, living costs and acceptable proof.'), s('Your study plan', 'Sample paragraph on explaining why this programme, why Canada and your plans after.')] },
  { slug: 'understanding-crs-points', kind: 'guide', title: 'Understanding CRS points', excerpt: 'Where your score comes from and the most realistic ways to raise it.', date: '2026-10-28', readMins: 6, tags: ['Express Entry', 'CRS'],
    sections: [s('The four parts of CRS', 'Sample paragraph on core factors, spouse factors, skill transferability and additional points.'), s('Improving your score', 'Sample paragraph on language scores, French, Canadian experience and nominations.')] },
  { slug: 'visitor-visa-refusals', kind: 'guide', title: 'Why visitor visas get refused — and what to do next', excerpt: 'The most common refusal reasons and how to address them in a new application.', date: '2026-10-10', readMins: 8, tags: ['Visit', 'Refusals'],
    sections: [s('Common reasons', 'Sample paragraph on ties to home country, purpose of visit and financial evidence.'), s('Getting your notes', 'Sample paragraph on requesting officer notes before re-applying.')] },
  { slug: 'demo-draw-update', kind: 'news', title: 'Express Entry draw update (sample)', excerpt: 'Sample news item showing how draw announcements will appear.', date: '2026-12-02', readMins: 2, tags: ['Draws'],
    sections: [s('What happened', 'Sample paragraph describing a draw. Real news will cite the official announcement and date.')] },
  { slug: 'demo-policy-update', kind: 'news', title: 'Policy change summary (sample)', excerpt: 'Sample news item showing how policy updates will be summarised.', date: '2026-11-25', readMins: 3, tags: ['Policy'],
    sections: [s('Summary', 'Sample paragraph summarising a policy change and who it affects.'), s('What it means for you', 'Sample paragraph with practical next steps.')] },
  { slug: 'demo-processing-update', kind: 'news', title: 'Processing times update (sample)', excerpt: 'Sample news item about changes to published processing times.', date: '2026-11-12', readMins: 2, tags: ['Processing times'],
    sections: [s('Overview', 'Sample paragraph. Real updates will link to the official processing-times page.')] },
];

export const articleBySlug = (kind: Article['kind'], slug: string) => articles.find((a) => a.kind === kind && a.slug === slug);
