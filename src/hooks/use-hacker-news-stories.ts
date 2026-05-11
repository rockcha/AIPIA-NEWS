import { useQueries, useQuery } from '@tanstack/react-query'

import { getStory, getStoryIds } from '@/services/hacker-news'
import type { HackerNewsStory, NewsCategory } from '@/types/hacker-news'

const STORY_LIMIT = 12
const FIVE_MINUTES = 1000 * 60 * 5
const THIRTY_MINUTES = 1000 * 60 * 30

export function useHackerNewsStories(category: NewsCategory) {
  // Cache the story id list per tab so switching tabs does not refetch every time.
  const storyIdsQuery = useQuery({
    queryKey: ['hacker-news', category, 'ids'],
    queryFn: () => getStoryIds(category),
    staleTime: FIVE_MINUTES,
    gcTime: THIRTY_MINUTES,
  })

  const visibleIds = storyIdsQuery.data?.slice(0, STORY_LIMIT) ?? []
  // Fetch each story with its own cache key so detail pages can reuse the same data.
  const storyQueries = useQueries({
    queries: visibleIds.map((id) => ({
      queryKey: ['hacker-news', 'story', id],
      queryFn: () => getStory(id),
      staleTime: FIVE_MINUTES,
      gcTime: THIRTY_MINUTES,
    })),
  })

  const stories = storyQueries
    .map((query) => query.data)
    .filter(isVisibleStory)

  return {
    stories,
    isLoading:
      storyIdsQuery.isLoading ||
      storyQueries.some((query) => query.isLoading || query.isPending),
    isError: storyIdsQuery.isError || storyQueries.some((query) => query.isError),
  }
}

function isVisibleStory(story: HackerNewsStory | null | undefined): story is HackerNewsStory {
  return Boolean(story && story.title && !story.deleted && !story.dead)
}
