// Maps the live site's image URLs to local copies bundled with the concept
// (captured from financenest.au, its S3 bucket, lender logo CDN, YouTube and Buzzsprout).
// Falls back to the original URL when no local copy exists.
import { MEDIA_MAP as MAP } from '../content/media-map.generated.js';
import { asset } from './assets.js';

const keyOf = (url) => String(url).replace(/&amp;/g, '&').split('?')[0];

export function media(url) {
  if (!url || typeof url !== 'string' || url.startsWith('data:')) return url;
  const k = MAP[keyOf(url)];
  return (k && asset(k)) || url;
}

export const ytThumb = (id) => asset(MAP[`yt:${id}`]) || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
