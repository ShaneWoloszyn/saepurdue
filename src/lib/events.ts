import eventsData from '../../content/events.json';
import { keep, notPast } from './content';
export type Ev = { date: string; time?: string; title: string; place?: string; type: string; text?: string; link?: string };
/** Upcoming events of a type, soonest first. Past events disappear on their own. */
export function upcoming(type: string): Ev[] {
  return (keep(eventsData.events as Record<string, string>[], ['date', 'title', 'type']) as unknown as Ev[])
    .filter((e) => e.type === type && notPast(e.date))
    .sort((a, b) => a.date.localeCompare(b.date));
}
