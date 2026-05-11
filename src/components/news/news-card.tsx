import { CalendarDays, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'

import type { HackerNewsStory } from '@/types/hacker-news'

type NewsCardProps = {
  story: HackerNewsStory
}

const dateFormatter = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
})

export function NewsCard({ story }: NewsCardProps) {
  return (
    <Link
      to={`/${story.id}`}
      className="group block h-full rounded-md border bg-card p-4 shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:-translate-y-1 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <article className="flex h-full flex-col gap-4">
        <img
          src={`https://picsum.photos/seed/aipia-news-${story.id}/288/192`}
          alt=""
          className="aspect-[3/2] w-full rounded-md object-cover transition-transform duration-200 ease-out group-hover:scale-[1.015]"
          loading="lazy"
        />
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-5">
          <h2 className="line-clamp-3 text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
            {story.title}
          </h2>
          <dl className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <UserRound className="size-4" aria-hidden="true" />
              <dt className="sr-only">Author</dt>
              <dd>{story.by}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <CalendarDays className="size-4" aria-hidden="true" />
              <dt className="sr-only">Date</dt>
              <dd>{dateFormatter.format(new Date(story.time * 1000))}</dd>
            </div>
          </dl>
        </div>
      </article>
    </Link>
  )
}
