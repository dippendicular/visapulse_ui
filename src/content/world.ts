/**
 * Stable facts per destination. `tz` is a representative city zone; differences are computed against the visitor's own clock.
 * SPEC-QUESTION: a person should verify each against the linked official source and set lastVerified.
 * Visa Pulse currently advises on Canada (CICC licence); other countries are information-only.
 */
export interface Destination {
  slug: string; name: string; tagline: string; capital: string; currency: string; languages: string;
  tz: string; tzCity: string; timeZones: string; pathways: string[]; href: string; advised: boolean;
  source: { label: string; url: string };
}

export const destinations: Destination[] = [
  { slug: 'canada', name: 'Canada', tagline: 'Points-based PR, strong study-to-work pathways.', capital: 'Ottawa', currency: 'Canadian dollar (CAD)', languages: 'English, French', tz: 'America/Toronto', tzCity: 'Toronto', timeZones: 'Six zones, Pacific to Newfoundland', pathways: ['Study permit', 'Express Entry', 'Provincial nominee', 'Family sponsorship'], href: '/destinations/canada', advised: true, source: { label: 'Government of Canada', url: 'https://www.canada.ca/en.html' } },
  { slug: 'australia', name: 'Australia', tagline: 'Skilled migration and world-class universities.', capital: 'Canberra', currency: 'Australian dollar (AUD)', languages: 'English', tz: 'Australia/Sydney', tzCity: 'Sydney', timeZones: 'Three main zones (western, central, eastern)', pathways: ['Student visa', 'Skilled independent', 'State nominated', 'Partner visa'], href: '/destinations/australia', advised: false, source: { label: 'Australian Government — Home Affairs', url: 'https://immi.homeaffairs.gov.au/' } },
  { slug: 'uk', name: 'United Kingdom', tagline: 'Graduate route and skilled worker visas.', capital: 'London', currency: 'Pound sterling (GBP)', languages: 'English', tz: 'Europe/London', tzCity: 'London', timeZones: 'One zone (GMT / BST)', pathways: ['Student visa', 'Graduate route', 'Skilled Worker', 'Family visa'], href: '/destinations', advised: false, source: { label: 'GOV.UK — Visas and immigration', url: 'https://www.gov.uk/browse/visas-immigration' } },
  { slug: 'usa', name: 'United States', tagline: 'Top universities and employer-sponsored routes.', capital: 'Washington, D.C.', currency: 'US dollar (USD)', languages: 'English (most widely used)', tz: 'America/New_York', tzCity: 'New York', timeZones: 'Six zones across the states, plus territories', pathways: ['F-1 student', 'OPT', 'H-1B', 'Family-based'], href: '/destinations', advised: false, source: { label: 'U.S. Department of State — Travel', url: 'https://travel.state.gov/' } },
  { slug: 'new-zealand', name: 'New Zealand', tagline: 'Green-list jobs and a high quality of life.', capital: 'Wellington', currency: 'New Zealand dollar (NZD)', languages: 'English, Māori, NZ Sign Language', tz: 'Pacific/Auckland', tzCity: 'Auckland', timeZones: 'One main zone (NZST / NZDT)', pathways: ['Student visa', 'Post-study work', 'Skilled migrant', 'Partner visa'], href: '/destinations', advised: false, source: { label: 'Immigration New Zealand', url: 'https://www.immigration.govt.nz/' } },
  { slug: 'ireland', name: 'Ireland', tagline: 'English-speaking EU base with stay-back options.', capital: 'Dublin', currency: 'Euro (EUR)', languages: 'Irish, English', tz: 'Europe/Dublin', tzCity: 'Dublin', timeZones: 'One zone (GMT / IST)', pathways: ['Study visa', 'Stamp 1G stay-back', 'Critical skills permit', 'Join family'], href: '/destinations', advised: false, source: { label: 'Irish Immigration Service', url: 'https://www.irishimmigration.ie/' } },
];

/** World clocks; the visitor's own clock is shown first by the component. */
export const worldClocks = [
  { city: 'Toronto', tz: 'America/Toronto' },
  { city: 'London', tz: 'Europe/London' },
  { city: 'New York', tz: 'America/New_York' },
  { city: 'Sydney', tz: 'Australia/Sydney' },
  { city: 'Dubai', tz: 'Asia/Dubai' },
];
