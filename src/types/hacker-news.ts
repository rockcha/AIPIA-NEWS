export const NEWS_CATEGORIES = ['top', 'new', 'best'] as const

export type NewsCategory = (typeof NEWS_CATEGORIES)[number]

export type HackerNewsItemType =
  | 'story'
  | 'job'
  | 'comment'
  | 'poll'
  | 'pollopt'

export type HackerNewsStory = {
  id: number
  title: string
  by: string
  time: number
  type: HackerNewsItemType
  url?: string
  score?: number
  descendants?: number
  deleted?: boolean
  dead?: boolean
}

export const NEWS_CATEGORY_LABELS: Record<NewsCategory, string> = {
  top: 'Top',
  new: 'New',
  best: 'Best',
}
