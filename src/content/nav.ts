import { goals } from './goals';
import { servicesByGoal } from './services';

export interface NavLink { label: string; href: string; description?: string }
export interface NavGroup { label: string; columns: { heading: string; links: NavLink[] }[] }

export const mainNav: (NavGroup | NavLink)[] = [
  {
    label: 'Services',
    columns: goals
      .map((g) => ({ heading: g.label, links: servicesByGoal(g.id).map((s) => ({ label: s.title, href: `/services/${s.slug}` })) }))
      .filter((c) => c.links.length > 0),
  },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Tools', href: '/tools' },
  {
    label: 'Resources',
    columns: [{ heading: 'Learn', links: [
      { label: 'All resources', href: '/resources' },
      { label: 'Glossary', href: '/resources/glossary' },
    ] }],
  },
  { label: 'Fees', href: '/fees' },
  { label: 'About', href: '/about' },
];

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  { heading: 'Services', links: [
    { label: 'All services', href: '/services' },
    { label: 'Express Entry', href: '/services/express-entry' },
    { label: 'Study Permit', href: '/services/study-permit' },
    { label: 'Visitor Visa', href: '/services/visitor-visa' },
    { label: 'Refusal Review', href: '/services/refusal-review' },
  ] },
  { heading: 'Explore', links: [
    { label: 'Destinations', href: '/destinations' },
    { label: 'Tools', href: '/tools' },
    { label: 'Resources', href: '/resources' },
    { label: 'Glossary', href: '/resources/glossary' },
  ] },
  { heading: 'Company', links: [
    { label: 'About', href: '/about' },
    { label: 'Fees', href: '/fees' },
    { label: 'Contact', href: '/contact' },
    { label: 'Book a consultation', href: '/book' },
  ] },
  { heading: 'Legal', links: [
    { label: 'Privacy policy', href: '/privacy' },
    { label: 'Terms of service', href: '/terms' },
    { label: 'Disclaimer', href: '/disclaimer' },
    { label: 'Complaints', href: '/complaints' },
    { label: 'Accessibility', href: '/accessibility' },
  ] },
];
