import { NewsCard } from '@/components/news/news-card'
import { NewsCardSkeleton } from '@/components/news/news-card-skeleton'
import { NewsTabs } from '@/components/news/news-tabs'
import { AppLayout } from '@/components/layout/app-layout'
import { useHackerNewsStories } from '@/hooks/use-hacker-news-stories'
import { useAppStore } from '@/store/use-app-store'

export function HomePage() {
  // Persisted tab selection keeps the last visited category after refresh.
  const category = useAppStore((state) => state.selectedNewsCategory)
  const setCategory = useAppStore((state) => state.setSelectedNewsCategory)
  const { stories, isLoading, isError } = useHackerNewsStories(category)

  return (
    <AppLayout actions={<NewsTabs value={category} onChange={setCategory} />}>
      <section className="grid gap-4 py-7 md:grid-cols-2 xl:grid-cols-3">
        {isError ? (
          <div className="rounded-md border bg-card p-5 text-sm text-muted-foreground md:col-span-2 xl:col-span-3">
            Failed to load news. Please try again later.
          </div>
        ) : isLoading ? (
          Array.from({ length: 9 }).map((_, index) => (
            <NewsCardSkeleton key={index} />
          ))
        ) : (
          stories.map((story) => <NewsCard key={story.id} story={story} />)
        )}
      </section>
    </AppLayout>
  )
}
