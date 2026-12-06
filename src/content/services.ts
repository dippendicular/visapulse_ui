import type { GoalId } from './goals';

export interface Service {
  slug: string;
  title: string;
  country: 'canada';
  goal: GoalId;
  summary: string;
  whoFor: string[];
  /** Official government page — the authoritative reference for this program. */
  official: { label: string; url: string };
  relatedCalculator?: { label: string; href: string };
  related: string[];
}

const IRCC = 'https://www.canada.ca/en/immigration-refugees-citizenship';

// Plain descriptions of public programs. Detailed eligibility, documents, fees and processing
// times come from the cms API (sourced + dated) and are not hardcoded here.
export const services: Service[] = [
  {
    slug: 'express-entry', title: 'Express Entry', country: 'canada', goal: 'pr',
    summary: 'Canada’s online system for permanent residence under the Federal Skilled Worker, Canadian Experience Class and Federal Skilled Trades programs. Candidates are ranked by Comprehensive Ranking System (CRS) score and invited to apply in draws.',
    whoFor: ['Skilled professionals with a university degree and work experience', 'Graduates and workers already in Canada', 'Applicants with strong English or French test results'],
    official: { label: 'IRCC — Express Entry', url: `${IRCC}/services/immigrate-canada/express-entry.html` },
    relatedCalculator: { label: 'Estimate your CRS score', href: '/tools/crs' },
    related: ['provincial-nominee-program', 'work-permit', 'study-permit'],
  },
  {
    slug: 'provincial-nominee-program', title: 'Provincial Nominee Program (PNP)', country: 'canada', goal: 'pr',
    summary: 'Provinces and territories nominate people who meet local labour-market needs. A nomination can lead to permanent residence, either through Express Entry or a separate paper-based process.',
    whoFor: ['Applicants with skills a specific province needs', 'Workers and graduates already in a province', 'Express Entry candidates looking for additional points'],
    official: { label: 'IRCC — Provincial nominees', url: `${IRCC}/services/immigrate-canada/provincial-nominees.html` },
    related: ['express-entry', 'work-permit'],
  },
  {
    slug: 'study-permit', title: 'Study Permit', country: 'canada', goal: 'study',
    summary: 'Permission to study at a designated learning institution (DLI) in Canada. We help with programme choice, admission, financial documents and the permit application.',
    whoFor: ['Students admitted to (or planning to apply to) a Canadian DLI', 'Graduates planning a master’s or diploma programme', 'Families planning study with accompanying spouse or children'],
    official: { label: 'IRCC — Study permit', url: `${IRCC}/services/study-canada/study-permit.html` },
    related: ['work-permit', 'express-entry'],
  },
  {
    slug: 'visitor-visa', title: 'Visitor Visa', country: 'canada', goal: 'visit',
    summary: 'A temporary resident visa to visit Canada for tourism, family visits or business meetings.',
    whoFor: ['Tourists', 'People visiting family or friends', 'Business visitors attending meetings or events'],
    official: { label: 'IRCC — Visit Canada', url: `${IRCC}/services/visit-canada.html` },
    related: ['super-visa', 'refusal-review'],
  },
  {
    slug: 'super-visa', title: 'Parent & Grandparent Super Visa', country: 'canada', goal: 'visit',
    summary: 'A long-stay visa that lets parents and grandparents of Canadian citizens and permanent residents visit for extended periods.',
    whoFor: ['Parents and grandparents of Canadian citizens or permanent residents'],
    official: { label: 'IRCC — Super visa', url: `${IRCC}/services/visit-canada/parent-grandparent-super-visa.html` },
    related: ['parent-sponsorship', 'visitor-visa'],
  },
  {
    slug: 'work-permit', title: 'Work Permits', country: 'canada', goal: 'work',
    summary: 'Employer-specific (including LMIA-based) and open work permits, including spousal open work permits and the post-graduation work permit (PGWP).',
    whoFor: ['Workers with a Canadian job offer', 'Spouses of eligible students and workers', 'Graduates of eligible Canadian programmes'],
    official: { label: 'IRCC — Work permits', url: `${IRCC}/services/work-canada/permit.html` },
    related: ['express-entry', 'provincial-nominee-program'],
  },
  {
    slug: 'spousal-sponsorship', title: 'Spouse & Partner Sponsorship', country: 'canada', goal: 'family',
    summary: 'Canadian citizens and permanent residents can sponsor a spouse, common-law or conjugal partner, or dependent child for permanent residence.',
    whoFor: ['Couples where one partner is a Canadian citizen or PR', 'Families sponsoring dependent children'],
    official: { label: 'IRCC — Sponsor your spouse, partner or children', url: `${IRCC}/services/immigrate-canada/family-sponsorship/spouse-partner-children.html` },
    related: ['parent-sponsorship', 'work-permit'],
  },
  {
    slug: 'parent-sponsorship', title: 'Parent & Grandparent Sponsorship', country: 'canada', goal: 'family',
    summary: 'A permanent residence route for parents and grandparents of Canadian citizens and permanent residents, opened through periodic invitation rounds.',
    whoFor: ['Canadian citizens and PRs who want their parents or grandparents to immigrate'],
    official: { label: 'IRCC — Sponsor parents and grandparents', url: `${IRCC}/services/immigrate-canada/family-sponsorship/sponsor-parents-grandparents.html` },
    related: ['super-visa', 'spousal-sponsorship'],
  },
  {
    slug: 'citizenship', title: 'Canadian Citizenship', country: 'canada', goal: 'pr',
    summary: 'Permanent residents who meet physical-presence, tax-filing and language requirements can apply to become Canadian citizens.',
    whoFor: ['Permanent residents of Canada'],
    official: { label: 'IRCC — Canadian citizenship', url: `${IRCC}/services/canadian-citizenship.html` },
    related: ['express-entry'],
  },
  {
    slug: 'start-up-visa', title: 'Start-up Visa', country: 'canada', goal: 'business',
    summary: 'A permanent residence route for entrepreneurs with support from a designated Canadian venture capital fund, angel investor group or business incubator.',
    whoFor: ['Founders with an innovative business idea and designated-organisation support'],
    official: { label: 'IRCC — Start-up visa', url: `${IRCC}/services/immigrate-canada/start-visa.html` },
    related: ['work-permit'],
  },
  {
    slug: 'refusal-review', title: 'Refusal Review & GCMS Notes', country: 'canada', goal: 'refusal',
    summary: 'We obtain your officer’s notes through an Access to Information and Privacy (ATIP) request, explain why the application was refused, and plan a stronger re-application.',
    whoFor: ['Applicants refused a visa or permit', 'Applicants whose file is taking unusually long'],
    official: { label: 'Government of Canada — Access to information and privacy', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/access-information-privacy.html' },
    related: ['reconsideration-appeal', 'visitor-visa', 'study-permit'],
  },
  {
    slug: 'reconsideration-appeal', title: 'Reconsideration & Appeal Support', country: 'canada', goal: 'refusal',
    summary: 'Support with reconsideration requests and preparing for appeals, and referral to a lawyer where Federal Court judicial review is the right route.',
    whoFor: ['Applicants with a refusal that may contain an error', 'Sponsors with a right of appeal'],
    official: { label: 'Immigration and Refugee Board of Canada', url: 'https://www.irb-cisr.gc.ca/en/' },
    related: ['refusal-review'],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const servicesByGoal = (goal: GoalId) => services.filter((s) => s.goal === goal);
