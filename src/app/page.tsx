import { CtaBand } from '@/components/CtaBand';
import { Faqs } from '@/components/Faqs';
import { JsonLd } from '@/components/JsonLd';
import { generalFaqs } from '@/content/faqs';
import { compliance, siteName, siteUrl } from '@/content/site';
import { Announcement } from './_sections/home/announcement';
import { CostOfLiving } from './_sections/home/CostOfLiving';
import {
  DestinationCompare, DrawTracker, FeePackages, InDemandJobs, ProcessingTimes, ResourcesPreview, TeamPreview, UniversitiesCarousel,
} from './_sections/home/DataSections';
import { GoalSelector } from './_sections/home/GoalSelector';
import { Hero } from './_sections/home/Hero';
import { HowWeWork } from './_sections/home/HowWeWork';
import { PopularPrograms } from './_sections/home/PopularPrograms';
import { ToolsTeaser } from './_sections/home/ToolsTeaser';
import { TrustStrip } from './_sections/home/TrustStrip';
import { WhyUs } from './_sections/home/WhyUs';

export const revalidate = 3600;

// Home (docs/04). Data sections hide themselves until cms serves real data.
// Not yet built: InteractiveGlobe (Phase 2), search bar (Meilisearch), exit-intent checklist, ProofSection (flagged off).
export default function HomePage() {
  return (
    <>
      <Announcement />
      <Hero />
      <TrustStrip />
      <GoalSelector />
      <ToolsTeaser />
      <DestinationCompare />
      <PopularPrograms />
      <HowWeWork />
      <CostOfLiving />
      <ProcessingTimes />
      <DrawTracker />
      <UniversitiesCarousel />
      <InDemandJobs />
      <FeePackages />
      <WhyUs />
      <TeamPreview />
      <ResourcesPreview />
      <Faqs faqs={generalFaqs} />
      <CtaBand title="Find your pathway in 3 minutes" />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ProfessionalService', name: siteName, url: siteUrl, areaServed: 'BD', description: `Immigration consultancy. ${compliance.regulatorName} licensed.` }} />
    </>
  );
}
