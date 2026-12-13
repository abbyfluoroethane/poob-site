import { getCollection } from 'astro:content';

/** All news posts, newest first. */
export async function getNews() {
  const posts = await getCollection('news');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const newsPath = (id: string) => `/news/${id}/`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
