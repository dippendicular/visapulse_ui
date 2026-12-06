import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui';
import { Gallery } from '@/components/Gallery';
import { canadaGallery } from '@/content/gallery';

type Link = { label: string; url: string };
type Guide = {
  country: string; intro: string; day: string;
  lifestyle: { title: string; text: string }[];
  cities: { name: string; text: string }[];
  universities: { name: string; city: string; url: string; note: string }[];
  planning: { title: string; text: string }[]; sources: Link[];
};

export function DestinationLife({ guide }: { guide: Guide }) {
  const photos: Record<string, string> = {
    Toronto: '/assets/images/destination-canada.webp', Vancouver: '/assets/gallery/vancouver.webp', Montréal: '/assets/gallery/montreal.webp', Calgary: '/assets/gallery/calgary.webp', Ottawa: '/assets/gallery/ottawa.webp', Halifax: '/assets/gallery/halifax.webp',
    Sydney: '/assets/gallery/sydney.webp', Melbourne: '/assets/gallery/melbourne.webp', Brisbane: '/assets/gallery/brisbane.webp', Perth: '/assets/gallery/perth.webp', Adelaide: '/assets/gallery/adelaide.webp',
  };
  const featureImage = guide.country === 'Canada' ? '/assets/gallery/banff.webp' : '/assets/gallery/sydney.webp';
  return (
    <section id="life" aria-labelledby="life-title" className="bg-surface py-20 text-fg md:py-28">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_1fr] lg:gap-20"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Beyond the numbers</p><h2 id="life-title" className="mt-4 text-4xl tracking-tight md:text-6xl">Life in {guide.country}</h2></div><p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">{guide.intro}</p></div>
        <figure className="mt-10"><img src={featureImage} alt="" loading="lazy" className="aspect-[16/7] min-h-[260px] w-full rounded-(--radius-panel) object-cover" /></figure>
        <div className="grid gap-10 py-12 lg:grid-cols-[1fr_1fr] lg:gap-20"><p className="max-w-xl text-2xl leading-relaxed tracking-tight md:text-3xl">{guide.day}</p><div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">{guide.lifestyle.map((item) => <div key={item.title}><h3 className="text-base font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-7 text-muted">{item.text}</p></div>)}</div></div>

        <div id={guide.country === 'Canada' ? 'gallery' : undefined} className="scroll-mt-28 border-t border-line pt-16"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Places to call home</p><h2 className="mt-3 text-3xl tracking-tight md:text-4xl">Different cities, different rhythms.</h2></div><p className="max-w-sm text-sm leading-6 text-muted">Look beyond the skyline: think about your course, commute, budget and community.</p></div>
          {guide.country === 'Canada' ? <div className="mt-9"><Gallery uniform items={canadaGallery.slice(0, 6).map((item) => ({ ...item, description: guide.cities.find((city) => item.caption.startsWith(city.name))?.text }))} label="Canadian cities in pictures" /><div className="mt-6 flex flex-wrap items-center justify-between gap-4"><p className="text-xs text-muted">Select a photo to enlarge it.</p><a href="/destinations/canada/gallery" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-accent">Explore the full gallery <ArrowUpRight size={16} aria-hidden /></a></div></div> : <div className="mt-9 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{guide.cities.map((city) => <article key={city.name}>{photos[city.name] ? <img src={photos[city.name]} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-(--radius-card) object-cover" /> : <div aria-hidden className="aspect-[16/10] rounded-(--radius-card) bg-gradient-to-br from-[#536b93] to-[#1b2947]" />}<h3 className="mt-4 text-2xl">{city.name}</h3><p className="mt-2 text-sm leading-7 text-muted">{city.text}</p></article>)}</div>}
        </div>

        <div className="grid gap-10 border-t border-line pt-16 mt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Studying here</p><h2 className="mt-3 text-3xl tracking-tight md:text-4xl">Start with the right fit.</h2><p className="mt-4 max-w-sm text-sm leading-7 text-muted">Explore these universities, then compare the course, entry requirements, fees, scholarships and location. This is a starting shortlist, not a ranking.</p></div><div className="border-t border-line">{guide.universities.map((university) => <a key={university.name} href={university.url} target="_blank" rel="noopener noreferrer" className="group grid gap-2 border-b border-line py-5 sm:grid-cols-[1fr_auto]"><div><p className="text-xs text-muted">{university.city}</p><h3 className="mt-1 text-xl group-hover:text-accent">{university.name}</h3><p className="mt-2 text-sm leading-6 text-muted">{university.note}</p></div><ArrowUpRight size={19} className="text-accent" aria-hidden /><span className="sr-only">Opens in a new tab</span></a>)}</div></div>

        <div className="mt-16 border-t border-line pt-12"><h2 className="text-3xl tracking-tight">Before you pack</h2><div className="mt-7 grid gap-8 md:grid-cols-3">{guide.planning.map((item) => <div key={item.title}><h3 className="font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-7 text-muted">{item.text}</p></div>)}</div><p className="mt-8 text-xs leading-6 text-muted">Official resources: {guide.sources.map((source, i) => <span key={source.url}>{i > 0 ? ' · ' : ''}<a href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">{source.label}</a></span>)}</p></div>
      </Container>
    </section>
  );
}
