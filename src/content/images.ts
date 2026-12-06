import type { Tone } from '@/components/ImageSlot';
import type { GoalId } from './goals';

/**
 * Card images. Put licensed photos in public/assets/images/ and set `src`.
 * TODO_CLIENT: supply licensed photography for programs and goals.
 */
export const programImages: Record<string, { src: string; tone: Tone }> = {
  'express-entry': { src: '', tone: 'red' },
  'provincial-nominee-program': { src: '', tone: 'navy' },
  'study-permit': { src: '', tone: 'amber' },
  'visitor-visa': { src: '', tone: 'sky' },
  'super-visa': { src: '', tone: 'stone' },
  'work-permit': { src: '', tone: 'green' },
  'spousal-sponsorship': { src: '', tone: 'red' },
  'parent-sponsorship': { src: '', tone: 'amber' },
};

export const goalImages: Record<GoalId, { src: string; tone: Tone }> = {
  study: { src: '', tone: 'amber' }, work: { src: '', tone: 'navy' }, pr: { src: '', tone: 'red' }, family: { src: '', tone: 'green' },
  visit: { src: '', tone: 'sky' }, business: { src: '', tone: 'stone' }, refusal: { src: '', tone: 'navy' },
};
