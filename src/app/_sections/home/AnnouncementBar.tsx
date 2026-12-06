'use client';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Announcement } from '@/lib/api-types';

/** Dismissible (localStorage). Rendered only when the cms has a live announcement. */
export function AnnouncementBar({ item }: { item: Announcement }) {
  const key = `announcement-dismissed-${item.id}`;
  const [hidden, setHidden] = useState(true);
  useEffect(() => setHidden(localStorage.getItem(key) === '1'), [key]);
  if (hidden) return null;
  return (
    <div className="relative z-50 bg-accent text-sm text-white">
      <div className="mx-auto flex max-w-(--container-wide) items-center justify-between gap-4 px-5 py-2 md:px-8">
        <a href={item.href} className="underline-offset-2 hover:underline">{item.text}</a>
        <button type="button" aria-label="Dismiss announcement" className="grid size-9 place-items-center" onClick={() => { localStorage.setItem(key, '1'); setHidden(true); }}>
          <X size={16} aria-hidden />
        </button>
      </div>
    </div>
  );
}
