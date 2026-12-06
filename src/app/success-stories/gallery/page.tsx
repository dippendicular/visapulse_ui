import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { DemoNotice } from '@/components/DemoBadge';
import { Gallery } from '@/components/Gallery';
import { PageHero, Section } from '@/components/ui';
import { officeGallery } from '@/content/gallery';

export const metadata: Metadata = { title: 'Gallery', description: 'Our office, seminars and client milestones.' };

export default function StoriesGalleryPage() {
  return (
    <>
      <PageHero eyebrow="Success stories" title="Gallery" lead="Moments from our office, seminars and client milestones." />
      <Section labelledBy="gallery-title">
        <DemoNotice>Photos are placeholders until real, consented images are added.</DemoNotice>
        <h2 id="gallery-title" className="sr-only">Photos</h2>
        <Gallery items={officeGallery} label="Visa Pulse gallery" />
      </Section>
      <CtaBand />
    </>
  );
}
