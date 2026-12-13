import type { APIRoute } from 'astro';
import { markPng } from '@/lib/creative';

export const GET: APIRoute = async () =>
  new Response(await markPng(48), { headers: { 'Content-Type': 'image/png' } });
