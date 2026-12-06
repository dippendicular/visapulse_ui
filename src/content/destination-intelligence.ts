type Source = { label: string; url: string };
type Metric = { value: string; label: string; period: string; source: Source };
type Story = { tag: string; date: string; title: string; summary: string; takeaway: string; source: Source };
type Signal = { label: string; detail: string; source: Source };
type Chart = { eyebrow: string; title: string; description: string; rows: { label: string; value: number }[]; max: number; source: Source };
export type DestinationIntelligenceData = {
  country: string;
  updated: string;
  summary: string;
  metrics: Metric[];
  stories: Story[];
  signals: Signal[];
  challenges: Story[];
  charts: Chart[];
};

const canadaLabour = { label: 'Statistics Canada · November 2026 Labour Force Survey', url: 'https://www150.statcan.gc.ca/n1/daily-quotidien/261204/dq261204a-eng.htm' };
const canadaLevels = { label: 'IRCC · 2027–2029 immigration levels', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/immigration-system/levels.html' };
const canadaHousing = { label: 'CMHC · 2026 mid-year rental market update', url: 'https://www.cmhc-schl.gc.ca/en/observer/2026/2026-mid-year-rental-market-update' };
const australiaLabour = { label: 'Australian Bureau of Statistics · key indicators', url: 'https://www.abs.gov.au/statistics/economy/key-indicators' };
const australiaPrices = { label: 'Australian Bureau of Statistics · October 2026 CPI', url: 'https://www.abs.gov.au/media-centre/media-releases/cpi-rose-49-year-october-2026' };
const australiaSkills = { label: 'Jobs and Skills Australia · 2026 shortages', url: 'https://www.jobsandskills.gov.au/news/occupation-shortages-continue-ease-while-new-analysis-reveals-whats-driving-persistent-gaps' };
const australiaVisa = { label: 'Study Australia · October 2026 visa update', url: 'https://www.studyaustralia.gov.au/en/tools-and-resources/news/student-visa-changes-october-2026' };

export const canadaIntelligence: DestinationIntelligenceData = {
  country: 'Canada', updated: '6 December 2026',
  summary: 'Hiring picked up slightly in November, but youth employment remains competitive. Immigration targets are stable for 2027 and rental affordability varies sharply by market.',
  metrics: [
    { value: '6.4%', label: 'Unemployment rate', period: 'November 2026 · seasonally adjusted', source: canadaLabour },
    { value: '+24k', label: 'Employment change', period: 'November 2026 · monthly', source: canadaLabour },
    { value: '13.4%', label: 'Youth unemployment', period: 'Ages 15–24 · November 2026', source: canadaLabour },
    { value: '380k', label: 'PR admissions target', period: '2027 · planned, not actual', source: canadaLevels },
  ],
  charts: [
    { eyebrow: 'Labour market · November 2026', title: 'The job market by age', description: 'Unemployment rate, seasonally adjusted. Youth refers to people aged 15–24.', rows: [{ label: 'All workers', value: 6.4 }, { label: 'Youth · 15–24', value: 13.4 }], max: 15, source: canadaLabour },
    { eyebrow: 'Labour market · monthly', title: 'Unemployment over time', description: 'Overall unemployment rate, seasonally adjusted.', rows: [{ label: 'October 2026', value: 6.7 }, { label: 'November 2026', value: 6.4 }], max: 10, source: canadaLabour },
  ],
  stories: [
    { tag: 'Immigration', date: '2027–2029 plan', title: 'Canada sets a stable admissions target', summary: 'The plan targets 380,000 permanent resident admissions and 150,000 new international student arrivals in 2027.', takeaway: 'Targets are planning figures, not individual guarantees. Check the current rules for your own pathway.', source: canadaLevels },
    { tag: 'Labour market', date: '4 December 2026', title: 'Employment edged up in November', summary: 'Employment rose by 24,000 while unemployment fell to 6.4%. The decline also reflected fewer people looking for work.', takeaway: 'A national rate is a starting point; local hiring and experience requirements may differ.', source: canadaLabour },
    { tag: 'Housing', date: '9 June 2026', title: 'Rental markets ease unevenly', summary: 'CMHC reported softer asking rents in major markets, but low-rent segments remained tight and occupied-unit rents continued to rise.', takeaway: 'Compare actual listings near your campus or workplace; a national trend does not describe every neighbourhood.', source: canadaHousing },
  ],
  signals: [
    { label: 'Construction', detail: '+17,000 jobs in November; monthly industry changes can be volatile.', source: canadaLabour },
    { label: 'Finance & real estate', detail: '+24,000 jobs in the combined finance, insurance, real estate, rental and leasing category.', source: canadaLabour },
    { label: 'Manufacturing', detail: 'Employment fell by 15,000 in November; check local employer demand and qualifications.', source: canadaLabour },
  ],
  challenges: [
    { tag: 'Budget', date: '2026', title: 'Affordable rentals remain hard to find', summary: 'Lower-cost rental segments remained tight even as some markets became more balanced.', takeaway: 'Include utilities, deposits, transport and a backup housing budget in your plan.', source: canadaHousing },
    { tag: 'Early careers', date: 'November 2026', title: 'Youth face a tougher job market', summary: 'Unemployment among people aged 15–24 was 13.4%, above the overall rate.', takeaway: 'Build experience and a financial cushion; do not assume a part-time job will arrive immediately.', source: canadaLabour },
  ],
};

export const australiaIntelligence: DestinationIntelligenceData = {
  country: 'Australia', updated: '6 December 2026',
  summary: 'Australia still has shortages in skilled occupations, while employment conditions have softened and living costs have risen. Recent student visa changes deserve close attention.',
  metrics: [
    { value: '4.9%', label: 'Unemployment rate', period: 'October 2026 · seasonally adjusted', source: australiaLabour },
    { value: '4.9%', label: 'Annual inflation', period: '12 months to October 2026', source: australiaPrices },
    { value: '27%', label: 'Occupations in shortage', period: '2026 · share of assessed occupations', source: australiaSkills },
    { value: '325k', label: 'Job vacancies', period: 'August 2026 · seasonally adjusted', source: australiaLabour },
  ],
  charts: [
    { eyebrow: 'Cost of living · annual CPI', title: 'Inflation is picking up', description: 'Change in consumer prices over the previous 12 months.', rows: [{ label: 'September 2026', value: 4.3 }, { label: 'October 2026', value: 4.9 }], max: 6, source: australiaPrices },
    { eyebrow: 'Labour market · October', title: 'Unemployment over a year', description: 'Overall unemployment rate, seasonally adjusted.', rows: [{ label: 'October 2025', value: 4.3 }, { label: 'October 2026', value: 4.9 }], max: 6, source: australiaLabour },
  ],
  stories: [
    { tag: 'Student visas', date: '2 October 2026', title: 'Onshore student visa rules changed', summary: 'Most temporary visa holders can no longer apply for a Student visa while in Australia under changes described by Study Australia.', takeaway: 'Review the official update and your own visa conditions before making a study or travel decision.', source: australiaVisa },
    { tag: 'Jobs', date: '2026 shortage list', title: 'Skill shortages ease, but persist', summary: 'Jobs and Skills Australia assessed 279 occupations as being in national shortage, down from 29% of occupations assessed in 2025.', takeaway: 'Shortages are occupation-specific and do not guarantee a job, registration or a visa.', source: australiaSkills },
    { tag: 'Cost of living', date: 'October 2026', title: 'Annual inflation reaches 4.9%', summary: 'Headline CPI rose 4.9% over the year to October, up from 4.3% in September.', takeaway: 'Build a buffer for rent, utilities and travel, and check costs in the city you choose.', source: australiaPrices },
  ],
  signals: [
    { label: 'Health & education', detail: 'Long-running shortages include some health and early childhood education occupations.', source: australiaSkills },
    { label: 'Trades & construction', detail: 'Persistent gaps include construction, electrotechnology and telecommunications trades.', source: australiaSkills },
    { label: 'Engineering & science', detail: 'Some professional occupations remain in long-running shortage; licensing and experience requirements vary.', source: australiaSkills },
  ],
  challenges: [
    { tag: 'Budget', date: 'October 2026', title: 'Prices are still rising', summary: 'Annual CPI inflation increased to 4.9%; headline inflation is not the same as your personal cost increase.', takeaway: 'Estimate accommodation, food and transport for your specific city and course.', source: australiaPrices },
    { tag: 'Labour market', date: 'October 2026', title: 'Employment conditions have softened', summary: 'The unemployment rate was 4.9%, up 0.6 percentage points from a year earlier.', takeaway: 'Check current vacancies and professional recognition before relying on a particular role.', source: australiaLabour },
  ],
};
