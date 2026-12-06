import { ButtonLink, PageHero } from '@/components/ui';

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="Page not found" lead="The page you were looking for doesn’t exist or has moved.">
      <ButtonLink href="/">Back to home</ButtonLink>
      <ButtonLink href="/services" variant="secondary">Our services</ButtonLink>
      <ButtonLink href="/tools" variant="secondary">Tools</ButtonLink>
    </PageHero>
  );
}
