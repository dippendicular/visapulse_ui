import { getAnnouncement } from '@/lib/data';
import { AnnouncementBar } from './AnnouncementBar';

export async function Announcement() {
  const item = await getAnnouncement();
  return item ? <AnnouncementBar item={item} /> : null;
}
