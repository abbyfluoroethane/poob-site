/**
 * The campaign kit. Each file is made at build time.
 *
 *   /kit/billboard-<slug>.svg|png   48 x 14 ft billboard
 *   /kit/poster-<slug>.svg|png      11 x 17 in poster with a QR code to the site
 *   /kit/poob-wordmark-*.svg        the wordmark as outlines
 *   /kit/poob-mark.svg              the on switch
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { billboard, creatives, markSvg, poster, toPng, wordmarkSvg } from '@/lib/creative';

type Make = (siteUrl: string) => Promise<string>;

const files: Record<string, Make> = {
  'poob-wordmark-black.svg': () => wordmarkSvg('#111110'),
  'poob-wordmark-oat.svg': () => wordmarkSvg('#FAFAF7'),
  'poob-mark.svg': async () => markSvg(),
};

for (const creative of creatives) {
  files[`billboard-${creative.slug}.svg`] = () => billboard(creative);
  files[`billboard-${creative.slug}.png`] = () => billboard(creative);
  files[`poster-${creative.slug}.svg`] = (siteUrl) => poster(creative, siteUrl);
  files[`poster-${creative.slug}.png`] = (siteUrl) => poster(creative, siteUrl);
}

export const getStaticPaths: GetStaticPaths = () =>
  Object.keys(files).map((file) => ({ params: { file } }));

export const GET: APIRoute = async ({ params, site }) => {
  const file = params.file ?? '';
  const make = files[file];
  if (!make) return new Response('Not found', { status: 404 });

  // The QR code on a poster goes to the home page of this deployment.
  const siteUrl = new URL(import.meta.env.BASE_URL, site ?? 'https://poob.sh').toString();
  const svg = await make(siteUrl);

  if (file.endsWith('.png')) {
    // Posters are 2200 x 3400 px, 200 dpi at 11 x 17 in.
    return new Response(await toPng(svg, file.startsWith('poster-') ? 2 : 1), {
      headers: { 'Content-Type': 'image/png' },
    });
  }
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
};
