import eventsData from '../../content/events.json';
import { ok, keep, notPast } from './content';
export type Ev = { date: string; endDate?: string; time?: string; title: string; place?: string; type: string; text?: string; link?: string };
/** Upcoming events of a type, soonest first. Past events disappear on their own. */
export function upcoming(type: string): Ev[] {
  return (keep(eventsData.events as Record<string, string>[], ['date', 'title', 'type']) as unknown as Ev[])
    .filter((e) => e.type === type && /^\d{4}-\d{2}-\d{2}$/.test(e.date) && notPast(ok(e.endDate) && /^\d{4}-\d{2}-\d{2}$/.test(e.endDate!) ? e.endDate : e.date))
    .sort((a, b) => a.date.localeCompare(b.date));
}
