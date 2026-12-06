import type { Tone } from '@/components/ImageSlot';
import type { GoalId } from './goals';

/** Generated editorial images for the home page cards. */
export const programImages: Record<string, { src: string; tone: Tone }> = {
  'express-entry': { src: '/assets/images/program-express.webp', tone: 'red' },
  'provincial-nominee-program': { src: '/assets/images/program-pnp.webp', tone: 'navy' },
  'study-permit': { src: '/assets/images/program-study.webp', tone: 'amber' },
  'visitor-visa': { src: '/assets/images/program-visitor.webp', tone: 'sky' },
  'super-visa': { src: '/assets/images/program-super.webp', tone: 'stone' },
  'work-permit': { src: '/assets/images/program-work.webp', tone: 'green' },
  'spousal-sponsorship': { src: '/assets/images/program-spouse.webp', tone: 'red' },
  'parent-sponsorship': { src: '/assets/images/program-parent.webp', tone: 'amber' },
};

export const goalImages: Record<GoalId, { src: string; tone: Tone }> = {
  study: { src: '/assets/images/student-campus.webp', tone: 'amber' }, work: { src: '/assets/images/goal-work.webp', tone: 'navy' }, pr: { src: '/assets/images/goal-pr.webp', tone: 'red' }, family: { src: '/assets/images/goal-family.webp', tone: 'green' },
  visit: { src: '/assets/images/goal-visit.webp', tone: 'sky' }, business: { src: '/assets/images/goal-business.webp', tone: 'stone' }, refusal: { src: '/assets/images/goal-refusal.webp', tone: 'navy' },
};
