import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, CalendarDays, ExternalLink, Star, UserRound } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import { AppLayout } from '@/components/layout/app-layout'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { getStory } from '@/services/hacker-news'

const dateFormatter = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

export function DetailPage() {
  const { id = '' } = useParams()
  const storyId = Number(id)
  const isValidId = Number.isInteger(storyId) && storyId > 0
  // Reuses the same story cache key that the list page preloads.
  const { data: story, isLoading, isError } = useQuery({
    queryKey: ['hacker-news', 'story', storyId],
    queryFn: () => getStory(storyId),
    enabled: isValidId,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
  })
  const storyUrl = story?.url ?? `https://news.ycombinator.com/item?id=${storyId}`

  return (
    <AppLayout maxWidth="narrow">
      <Button asChild variant="ghost" className="my-7 w-fit">
        <Link to="/">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back
        </Link>
      </Button>

      {!isValidId ? (
        <MessageCard title="Invalid story" description="This story id is not valid." />
      ) : isLoading ? (
        <DetailSkeleton />
      ) : isError ? (
        <MessageCard
          title="Load failed"
          description="We could not load this story. Please try again later."
        />
      ) : story ? (
        <section className="overflow-hidden rounded-md border bg-card">
          <DetailImage storyId={story.id} />
          <div className="p-6">
            <p className="mb-3 text-sm font-medium text-muted-foreground">
              Hacker News #{story.id}
            </p>
            <h1 className="text-3xl font-semibold leading-tight tracking-normal">
              {story.title}
            </h1>
            <dl className="mt-8 grid gap-4 text-sm">
              <DetailRow icon={UserRound} label="Author" value={story.by} />
              <DetailRow icon={Star} label="Score" value={`${story.score ?? 0} points`} />
              <DetailRow
                icon={CalendarDays}
                label="Date"
                value={dateFormatter.format(new Date(story.time * 1000))}
              />
              <div className="grid gap-2 border-t pt-4 md:grid-cols-[120px_minmax(0,1fr)]">
                <dt className="flex items-center gap-2 text-muted-foreground">
                  <ExternalLink className="size-4" aria-hidden="true" />
                  URL
                </dt>
                <dd className="min-w-0">
                  <a
                    href={storyUrl}
                    target="_blank"
                    rel="noreferrer"
                    title={storyUrl}
                    className="block truncate font-medium text-foreground transition-colors hover:text-primary hover:underline"
                  >
                    {storyUrl}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      ) : (
        <MessageCard title="Not found" description="This story could not be found." />
      )}
    </AppLayout>
  )
}

type DetailImageProps = {
  storyId: number
}

function DetailImage({ storyId }: DetailImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const imageUrl = `https://picsum.photos/seed/aipia-news-${storyId}/960/420`

  return (
    <div className="relative aspect-[16/7] w-full overflow-hidden bg-muted">
      {/* Keep the image area stable while the remote placeholder image loads. */}
      {!isLoaded && <Skeleton className="absolute inset-0 rounded-none" />}
      <img
        key={imageUrl}
        src={imageUrl}
        alt=""
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  )
}

type DetailRowProps = {
  icon: typeof UserRound
  label: string
  value: string
}

function DetailRow({ icon: Icon, label, value }: DetailRowProps) {
  return (
    <div className="grid gap-2 border-t pt-4 md:grid-cols-[120px_1fr]">
      <dt className="flex items-center gap-2 text-muted-foreground">
        <Icon className="size-4" aria-hidden="true" />
        {label}
      </dt>
      <dd className="font-medium">{value}</dd>
    </div>
  )
}

type MessageCardProps = {
  title: string
  description: string
}

function MessageCard({ title, description }: MessageCardProps) {
  return (
    <section className="rounded-md border bg-card p-6">
      <h1 className="text-2xl font-semibold tracking-normal">{title}</h1>
      <p className="mt-2 text-muted-foreground">{description}</p>
    </section>
  )
}

function DetailSkeleton() {
  return (
    <section className="overflow-hidden rounded-md border bg-card">
      <Skeleton className="aspect-[16/7] w-full rounded-none" />
      <div className="p-6">
        <Skeleton className="mb-3 h-4 w-32" />
        <div className="space-y-3">
          <Skeleton className="h-8 w-11/12" />
          <Skeleton className="h-8 w-8/12" />
        </div>
        <div className="mt-8 grid gap-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-14 w-full" />
        </div>
      </div>
    </section>
  )
}
