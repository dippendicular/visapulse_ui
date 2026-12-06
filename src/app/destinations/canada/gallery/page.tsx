import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { Gallery } from '@/components/Gallery';
import { PageHero, Section } from '@/components/ui';
import { canadaGallery } from '@/content/gallery';

export const metadata: Metadata = { title: 'Canada gallery', description: 'Cities, campuses and landscapes across Canada.' };

export default function CanadaGalleryPage() {
  return (
    <>
      <PageHero eyebrow="Canada" title="Canada gallery" lead="Cities, campuses and landscapes across the country." />
      <Section labelledBy="photos-title">
        <h2 id="photos-title" className="sr-only">Photos</h2>
        <Gallery items={canadaGallery} label="Canada gallery" />
        <p className="mt-6 text-sm text-muted">Photos are credited in the viewer. <a href="/destinations/canada" className="underline">← Back to the Canada guide</a></p>
      </Section>
      <CtaBand />
    </>
  );
}
