import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatBlock } from './StatBlock';

// Storybook demo values are illustrative and never rendered on the site.
const meta: Meta<typeof StatBlock> = { title: 'Content/StatBlock', component: StatBlock };
export default meta;
export const Default: StoryObj<typeof StatBlock> = {
  args: {
    value: '42',
    unit: 'days',
    label: 'Example processing time (demo value)',
    source: { label: 'Example source', url: 'https://example.org' },
    lastVerified: '2026-01-15',
  },
};
