import type { GalleryItem } from '@/components/Gallery';

/** AI-generated editorial depictions of destination locations. */
export const canadaGallery: GalleryItem[] = [
  { src: '/assets/images/destination-canada.webp', alt: 'Toronto skyline from the waterfront', caption: 'Toronto, Ontario', tall: true },
  { src: '/assets/gallery/vancouver.webp', alt: 'Vancouver waterfront and mountains', caption: 'Vancouver, British Columbia' },
  { src: '/assets/gallery/montreal.webp', alt: 'Old Montréal street', caption: 'Montréal, Québec' },
  { src: '/assets/gallery/ottawa.webp', alt: 'Parliament Hill in Ottawa', caption: 'Ottawa, Ontario' },
  { src: '/assets/gallery/calgary.webp', alt: 'Calgary skyline', caption: 'Calgary, Alberta', tall: true },
  { src: '/assets/gallery/halifax.webp', alt: 'Halifax waterfront', caption: 'Halifax, Nova Scotia' },
  { src: '/assets/gallery/banff.webp', alt: 'Lake Louise in Banff National Park', caption: 'Banff National Park', tall: true },
  { src: '/assets/gallery/quebec-city.webp', alt: 'Québec City old town in winter', caption: 'Québec City, Québec' },
  { src: '/assets/gallery/campus.webp', alt: 'University campus in autumn', caption: 'Campus life' },
  { src: '/assets/gallery/winnipeg.webp', alt: 'Winnipeg skyline', caption: 'Winnipeg, Manitoba' },
  { src: '/assets/gallery/yukon.webp', alt: 'Northern lights over Yukon', caption: 'Northern lights, Yukon' },
  { src: '/assets/gallery/saskatchewan.webp', alt: 'Prairie fields in Saskatchewan', caption: 'Saskatchewan prairies', tall: true },
];

export const australiaGallery: GalleryItem[] = [
  { src: '/assets/gallery/sydney.webp', alt: 'Sydney Harbour', caption: 'Sydney, New South Wales', tall: true },
  { src: '/assets/gallery/melbourne.webp', alt: 'Melbourne and the Yarra River', caption: 'Melbourne, Victoria' },
  { src: '/assets/gallery/brisbane.webp', alt: 'Brisbane skyline and river', caption: 'Brisbane, Queensland' },
  { src: '/assets/gallery/perth.webp', alt: 'Perth and the Swan River', caption: 'Perth, Western Australia' },
  { src: '/assets/gallery/adelaide.webp', alt: 'Adelaide city and parklands', caption: 'Adelaide, South Australia', tall: true },
  { src: '/assets/gallery/hobart.webp', alt: 'Hobart waterfront', caption: 'Hobart, Tasmania' },
];

// TODO_CLIENT: demo office/event photos for the success-stories gallery.
export const officeGallery: GalleryItem[] = [
  { src: '', alt: 'Visa Pulse office reception', caption: 'Our Dhaka office', tone: 'red', tall: true },
  { src: '', alt: 'Consultation in progress', caption: 'Consultation day', tone: 'navy' },
  { src: '', alt: 'Information seminar', caption: 'Study-in-Canada seminar', tone: 'amber' },
  { src: '', alt: 'Client celebrating approval', caption: 'Approval celebration', tone: 'green' },
  { src: '', alt: 'Team photo', caption: 'The team', tone: 'stone', tall: true },
  { src: '', alt: 'Pre-departure briefing', caption: 'Pre-departure briefing', tone: 'sky' },
];
