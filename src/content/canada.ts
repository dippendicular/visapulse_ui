/**
 * Stable public facts about Canada. Each block links its official source.
 * SPEC-QUESTION: set `lastVerified` after a person checks each source (CLAUDE.md rule 2).
 */
export const canadaSources = {
  provinces: { label: 'Government of Canada — Provinces and territories', url: 'https://www.canada.ca/en/intergovernmental-affairs/services/provinces-territories.html' },
  languages: { label: 'Government of Canada — Official languages', url: 'https://www.canada.ca/en/canadian-heritage/services/official-languages-bilingualism.html' },
  timezones: { label: 'National Research Council — Time zones', url: 'https://nrc.canada.ca/en/certifications-evaluations-standards/canadas-official-time/time-zones-daylight-saving-time' },
  climate: { label: 'Government of Canada — Weather and climate', url: 'https://weather.gc.ca/' },
  lastVerified: null as string | null,
};

export const atAGlance = [
  { label: 'Capital', value: 'Ottawa' },
  { label: 'Official languages', value: 'English and French' },
  { label: 'Currency', value: 'Canadian dollar (CAD)' },
  { label: 'Provinces & territories', value: '10 provinces, 3 territories' },
  { label: 'Time zones', value: 'Six, from Pacific to Newfoundland' },
];

export const provinces: { name: string; capital: string; kind: 'Province' | 'Territory'; region: string }[] = [
  { name: 'British Columbia', capital: 'Victoria', kind: 'Province', region: 'West Coast' },
  { name: 'Alberta', capital: 'Edmonton', kind: 'Province', region: 'Prairies' },
  { name: 'Saskatchewan', capital: 'Regina', kind: 'Province', region: 'Prairies' },
  { name: 'Manitoba', capital: 'Winnipeg', kind: 'Province', region: 'Prairies' },
  { name: 'Ontario', capital: 'Toronto', kind: 'Province', region: 'Central' },
  { name: 'Québec', capital: 'Québec City', kind: 'Province', region: 'Central' },
  { name: 'New Brunswick', capital: 'Fredericton', kind: 'Province', region: 'Atlantic' },
  { name: 'Nova Scotia', capital: 'Halifax', kind: 'Province', region: 'Atlantic' },
  { name: 'Prince Edward Island', capital: 'Charlottetown', kind: 'Province', region: 'Atlantic' },
  { name: 'Newfoundland and Labrador', capital: 'St. John’s', kind: 'Province', region: 'Atlantic' },
  { name: 'Yukon', capital: 'Whitehorse', kind: 'Territory', region: 'North' },
  { name: 'Northwest Territories', capital: 'Yellowknife', kind: 'Territory', region: 'North' },
  { name: 'Nunavut', capital: 'Iqaluit', kind: 'Territory', region: 'North' },
];

export const cities = [
  { name: 'Toronto', province: 'Ontario', blurb: 'Canada’s largest city and financial centre; very diverse with a large South Asian community.' },
  { name: 'Vancouver', province: 'British Columbia', blurb: 'Pacific coast city known for mild winters, tech and film industries.' },
  { name: 'Montreal', province: 'Québec', blurb: 'Bilingual cultural hub with major universities; French is widely used.' },
  { name: 'Calgary', province: 'Alberta', blurb: 'Energy and business centre close to the Rocky Mountains.' },
  { name: 'Ottawa', province: 'Ontario', blurb: 'The national capital, with many public-sector and tech employers.' },
  { name: 'Edmonton', province: 'Alberta', blurb: 'Alberta’s capital, with a strong education and energy sector.' },
  { name: 'Winnipeg', province: 'Manitoba', blurb: 'Central prairie city with an established immigrant community.' },
  { name: 'Halifax', province: 'Nova Scotia', blurb: 'Atlantic port city with growing education and ocean-tech sectors.' },
];

export const seasons = [
  { name: 'Winter', months: 'Dec–Mar', text: 'Cold across most of the country, with snow; coastal BC is milder and rainier.' },
  { name: 'Spring', months: 'Apr–May', text: 'Thawing and variable; a common time for new arrivals to settle in.' },
  { name: 'Summer', months: 'Jun–Aug', text: 'Warm to hot in most cities, with long daylight hours.' },
  { name: 'Autumn', months: 'Sep–Nov', text: 'Cool and colourful; the main university intake begins in September.' },
];
