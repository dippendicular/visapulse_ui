import { goals } from './goals';
import { servicesByGoal } from './services';
import { calculators } from './tools';

export interface NavLink { label: string; href: string; description?: string }
export interface NavGroup { label: string; columns: { heading: string; links: NavLink[] }[] }

export const mainNav: (NavGroup | NavLink)[] = [
  {
    label: 'About',
    columns: [{ heading: 'Who we are', links: [
      { label: 'About Visa Pulse', href: '/about' },
      { label: 'Our consultant', href: '/about/consultant' },
      { label: 'How we work', href: '/about#process' },
      { label: 'Contact', href: '/contact' },
    ] }],
  },
  {
    label: 'Services',
    columns: [
      ...goals
        .map((g) => ({ heading: g.label, links: servicesByGoal(g.id).map((s) => ({ label: s.title, href: `/services/${s.slug}` })) }))
        .filter((c) => c.links.length > 0),
    ],
  },
  {
    label: 'Fees',
    columns: [{ heading: 'Pricing', links: [
      { label: 'Fees overview', href: '/fees' },
      { label: 'Consultations', href: '/fees#consultations' },
      { label: 'Service packages', href: '/fees#packages' },
      { label: 'Compare packages', href: '/fees#compare' },
      { label: 'Government fees', href: '/fees#government-fees' },
      { label: 'Payment methods', href: '/fees#payment-methods' },
      { label: 'Refund policy', href: '/fees#refund-policy' },
    ] }],
  },
  {
    label: 'Resources',
    columns: [
      { heading: 'Learn', links: [
        { label: 'All resources', href: '/resources' },
        { label: 'Guides', href: '/resources#guides' },
        { label: 'News & updates', href: '/resources#news' },
        { label: 'Document checklists', href: '/resources/checklists' },
      ] },
      { heading: 'Reference', links: [
        { label: 'Glossary', href: '/resources/glossary' },
        { label: 'Draw tracker', href: '/resources#draws' },
        { label: 'FAQ', href: '/resources#faq' },
      ] },
    ],
  },
  {
    label: 'Tools',
    columns: [
      { heading: 'Calculators', links: [...calculators.filter((c) => c.href).map((c) => ({ label: c.name, href: c.href! })), { label: 'All tools', href: '/tools' }] },
      { heading: 'Coming soon', links: calculators.filter((c) => !c.href).map((c) => ({ label: c.name, href: '/tools' })) },
    ],
  },
  {
    label: 'Destinations',
    columns: [
      { heading: 'Countries', links: [
        { label: 'Canada', href: '/destinations/canada' },
        { label: 'Australia', href: '/destinations/australia' },
      ] },
      { heading: 'Explore', links: [{ label: 'Explore all destinations →', href: '/destinations' }] },
    ],
  },
  {
    label: 'Success stories',
    columns: [{ heading: 'Results', links: [
      { label: 'Client stories', href: '/success-stories' },
      { label: 'Outcomes & analytics', href: '/success-stories/analytics' },
      { label: 'Gallery', href: '/success-stories/gallery' },
    ] }],
  },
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
    { label: 'Canada guide', href: '/destinations/canada' },
    { label: 'Tools', href: '/tools' },
    { label: 'Resources', href: '/resources' },
    { label: 'Success stories', href: '/success-stories' },
  ] },
  { heading: 'Company', links: [
    { label: 'About', href: '/about' },
    { label: 'Our consultant', href: '/about/consultant' },
    { label: 'Fees', href: '/fees' },
    { label: 'Contact', href: '/contact' },
  ] },
  { heading: 'Legal', links: [
    { label: 'Privacy policy', href: '/privacy' },
    { label: 'Terms of service', href: '/terms' },
    { label: 'Disclaimer', href: '/disclaimer' },
    { label: 'Complaints', href: '/complaints' },
    { label: 'Accessibility', href: '/accessibility' },
  ] },
];
