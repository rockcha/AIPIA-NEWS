import type { HackerNewsStory, NewsCategory } from '@/types/hacker-news'

const HACKER_NEWS_API_BASE = 'https://hacker-news.firebaseio.com/v0'

export async function getStoryIds(category: NewsCategory) {
  // Hacker News exposes separate id lists for top, new, and best stories.
  const response = await fetch(`${HACKER_NEWS_API_BASE}/${category}stories.json`)

  if (!response.ok) {
    throw new Error(`Failed to fetch ${category} stories`)
  }

  return (await response.json()) as number[]
}

export async function getStory(id: number) {
  // Individual story payloads contain title, author, score, time, and URL.
  const response = await fetch(`${HACKER_NEWS_API_BASE}/item/${id}.json`)

  if (!response.ok) {
    throw new Error(`Failed to fetch story ${id}`)
  }

  return (await response.json()) as HackerNewsStory | null
}
