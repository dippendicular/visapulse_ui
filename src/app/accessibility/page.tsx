import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = { title: 'Accessibility statement' };

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility statement">
      <p>We aim for this website to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>
      <h2>What we do</h2>
      <ul>
        <li>Semantic structure, keyboard navigation and visible focus on every page.</li>
        <li>Text alternatives for images and charts.</li>
        <li>Animations are reduced or turned off when your device asks for reduced motion.</li>
      </ul>
      <h2>Feedback</h2>
      <p>If you find something hard to use, please <a href="/contact">tell us</a> and we will fix it.</p>
    </LegalPage>
  );
}
