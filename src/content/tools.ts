// Calculator catalogue (docs/06). All logic runs in the browser from src/calc. `href` = live page.
export const calculators: { id: string; name: string; country: string; description: string; href?: string }[] = [
  { id: 'ca-crs', name: 'Express Entry CRS calculator', country: 'Canada', description: 'Estimate your Comprehensive Ranking System score and see how to improve it.', href: '/tools/crs' },
  { id: 'ca-fsw67', name: 'FSW 67-point grid', country: 'Canada', description: 'Check whether you meet the Federal Skilled Worker 67-point pass mark.', href: '/tools/fsw-67' },
  { id: 'lang-convert', name: 'Language score converter', country: 'All', description: 'Convert IELTS and CELPIP scores to CLB levels.', href: '/tools/clb-converter' },
  { id: 'pof', name: 'Proof of funds checker', country: 'Canada', description: 'Check the settlement funds required for your family size.' },
  { id: 'study-cost', name: 'Study cost estimator', country: 'Canada', description: 'Estimate tuition, living, flights and visa fees in your currency.' },
  { id: 'quiz', name: 'Program finder', country: 'All', description: 'Answer a few questions and get ranked programs with reasons.' },
  { id: 'ca-pnp', name: 'Provincial nominee calculators', country: 'Canada', description: 'Points calculators for SINP, BC PNP, MPNP, NSNP, OINP and RCIP streams.' },
];
