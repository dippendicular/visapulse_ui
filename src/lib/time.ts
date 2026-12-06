/** UTC offset (minutes) of an IANA time zone at a given instant — DST-correct via Intl. */
export function tzOffsetMinutes(timeZone: string, at: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(at);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'));
  return Math.round((asUtc - Math.floor(at.getTime() / 60000) * 60000) / 60000);
}

/** "3 h ahead of you" / "5 h 30 min behind you" / "Same time as you" relative to the browser's zone. */
export function relativeToVisitor(timeZone: string, at: Date = new Date()): string {
  const diff = tzOffsetMinutes(timeZone, at) + at.getTimezoneOffset(); // getTimezoneOffset is UTC − local
  if (diff === 0) return 'Same time as you';
  const abs = Math.abs(diff), h = Math.floor(abs / 60), m = abs % 60;
  return `${h ? `${h} h` : ''}${h && m ? ' ' : ''}${m ? `${m} min` : ''} ${diff > 0 ? 'ahead of' : 'behind'} you`;
}
