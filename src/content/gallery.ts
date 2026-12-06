import type { GalleryItem } from '@/components/Gallery';

/**
 * Gallery photos. Add licensed images to public/assets/gallery/ and set `src` (+ `credit`).
 * Empty `src` renders a styled placeholder. TODO_CLIENT: supply licensed photography.
 */
export const canadaGallery: GalleryItem[] = [
  { src: '', alt: 'Toronto skyline at dusk', caption: 'Toronto, Ontario', tone: 'navy', tall: true },
  { src: '', alt: 'Mountains near Vancouver', caption: 'Vancouver, British Columbia', tone: 'sky' },
  { src: '', alt: 'Old Montreal street', caption: 'Montreal, Québec', tone: 'stone' },
  { src: '', alt: 'Parliament Hill in Ottawa', caption: 'Ottawa, Ontario', tone: 'red' },
  { src: '', alt: 'Calgary skyline with the Rockies behind', caption: 'Calgary, Alberta', tone: 'amber', tall: true },
  { src: '', alt: 'Halifax waterfront', caption: 'Halifax, Nova Scotia', tone: 'sky' },
  { src: '', alt: 'Lake in Banff National Park', caption: 'Banff National Park', tone: 'green', tall: true },
  { src: '', alt: 'Québec City old town in winter', caption: 'Québec City, Québec', tone: 'stone' },
  { src: '', alt: 'University campus in autumn', caption: 'Campus life', tone: 'amber' },
  { src: '', alt: 'Winnipeg downtown', caption: 'Winnipeg, Manitoba', tone: 'navy' },
  { src: '', alt: 'Northern lights over Yukon', caption: 'Northern lights, Yukon', tone: 'green' },
  { src: '', alt: 'Prairie fields in Saskatchewan', caption: 'Saskatchewan prairies', tone: 'amber', tall: true },
];

// TODO_CLIENT: demo office/event photos for the success-stories gallery.
export const officeGallery: GalleryItem[] = [
  { src: '', alt: 'Visa Pulse office reception', caption: 'Our Dhaka office (demo)', tone: 'red', tall: true },
  { src: '', alt: 'Consultation in progress', caption: 'Consultation day (demo)', tone: 'navy' },
  { src: '', alt: 'Information seminar', caption: 'Study-in-Canada seminar (demo)', tone: 'amber' },
  { src: '', alt: 'Client celebrating approval', caption: 'Approval celebration (demo)', tone: 'green' },
  { src: '', alt: 'Team photo', caption: 'The team (demo)', tone: 'stone', tall: true },
  { src: '', alt: 'Pre-departure briefing', caption: 'Pre-departure briefing (demo)', tone: 'sky' },
];
