import type { APIRoute } from 'astro';
import { shareImage, toPng } from '@/lib/creative';

export const GET: APIRoute = async () =>
  new Response(await toPng(await shareImage()), { headers: { 'Content-Type': 'image/png' } });
