import { ArrowUpRight, BookOpen, ClipboardList, Newspaper, Type } from 'lucide-react';
import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { DemoNotice } from '@/components/DemoBadge';
import { Faqs } from '@/components/Faqs';
import { Card, PageHero, Section, SectionHeading } from '@/components/ui';
import { articles } from '@/content/demo/articles';
import { generalFaqs } from '@/content/faqs';
import { formatDate } from '@/lib/format';
import { DrawTracker } from '../_sections/home/DataSections';

export const metadata: Metadata = { title: 'Resources', description: 'Guides, news, document checklists, a glossary and the Express Entry draw tracker.' };
export const revalidate = 3600;

const hubs = [
  { href: '/resources#guides', Icon: BookOpen, title: 'Guides', body: 'In-depth, step-by-step explainers.' },
  { href: '/resources#news', Icon: Newspaper, title: 'News & updates', body: 'Draws, policy and processing changes.' },
  { href: '/resources/checklists', Icon: ClipboardList, title: 'Checklists', body: 'What to prepare for each application.' },
  { href: '/resources/glossary', Icon: Type, title: 'Glossary', body: 'CRS, ITA, LMIA and more, explained.' },
];

function ArticleCard({ a }: { a: (typeof articles)[number] }) {
  return (
    <Card href={`/resources/${a.kind === 'guide' ? 'guides' : 'news'}/${a.slug}`} className="flex flex-col">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">{a.tags[0]}</p>
      <h3 className="mt-3 text-xl">{a.title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted">{a.excerpt}</p>
      <p className="mt-6 text-xs text-muted"><time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readMins} min read</p>
    </Card>
  );
}

export default function ResourcesPage() {
  const guides = articles.filter((a) => a.kind === 'guide');
  const news = articles.filter((a) => a.kind === 'news');
  return (
    <>
      <PageHero eyebrow="Resources" title="Guides, news and data" lead="Practical, up-to-date information for applicants everywhere — every figure with its source and date." />
      <Section labelledBy="sections-title">
        <h2 id="sections-title" className="sr-only">Sections</h2>
        <ul data-reveal-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {hubs.map(({ href, Icon, title, body }) => (
            <li key={title}>
              <Card href={href} className="group">
                <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent"><Icon size={22} aria-hidden /></span>
                <h3 className="mt-5 flex items-center justify-between text-lg">{title}<ArrowUpRight size={18} aria-hidden className="text-muted transition group-hover:text-accent" /></h3>
                <p className="mt-1 text-sm text-muted">{body}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="dark" labelledBy="guides-title">
        <DemoNotice>Articles below are samples showing the layout. Real, sourced guides will replace them.</DemoNotice>
        <SectionHeading id="guides-title" eyebrow="Learn" title="Guides" />
        <ul data-reveal-group className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{guides.map((a) => <li key={a.slug}><ArticleCard a={a} /></li>)}</ul>
      </Section>
      <Section labelledBy="news-title">
        <SectionHeading id="news-title" eyebrow="Latest" title="News & updates" />
        <ul data-reveal-group className="grid gap-5 md:grid-cols-3">{news.map((a) => <li key={a.slug}><ArticleCard a={a} /></li>)}</ul>
      </Section>
      <DrawTracker />
      <Faqs faqs={generalFaqs} />
      <CtaBand />
    </>
  );
}
