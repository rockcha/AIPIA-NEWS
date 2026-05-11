import {
  NEWS_CATEGORIES,
  NEWS_CATEGORY_LABELS,
  type NewsCategory,
} from '@/types/hacker-news'
import { cn } from '@/lib/utils'

type NewsTabsProps = {
  value: NewsCategory
  onChange: (value: NewsCategory) => void
}

export function NewsTabs({ value, onChange }: NewsTabsProps) {
  return (
    <div className="inline-grid grid-cols-3 rounded-md border bg-secondary p-1">
      {NEWS_CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          className={cn(
            'h-9 cursor-pointer rounded-sm px-4 text-sm font-medium text-muted-foreground transition-colors',
            'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
            value === category && 'bg-background text-foreground shadow-sm',
          )}
          aria-pressed={value === category}
          onClick={() => onChange(category)}
        >
          {NEWS_CATEGORY_LABELS[category]}
        </button>
      ))}
    </div>
  )
}
