import type { APIRoute } from 'astro';
import { markPng } from '@/lib/creative';

// App icons get a Founder Black ground. iOS adds the corner radius.
export const GET: APIRoute = async () =>
  new Response(await markPng(180, '#111110'), { headers: { 'Content-Type': 'image/png' } });
