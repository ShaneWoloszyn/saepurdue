import gallery from '../../content/gallery.json';
import { ok, asset } from './content';
export const galleryCount = gallery.photos.filter((p) => asset(p.file) && ok(p.alt)).length;
export const galleryReady = galleryCount >= 4;
