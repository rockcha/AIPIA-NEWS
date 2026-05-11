import { Skeleton } from '@/components/ui/skeleton'

export function NewsCardSkeleton() {
  return (
    <article className="flex h-full flex-col gap-4 rounded-md border bg-card p-4 shadow-sm">
      <Skeleton className="aspect-[3/2] w-full" />
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-5">
        <div className="space-y-3">
          <Skeleton className="h-5 w-11/12" />
          <Skeleton className="h-5 w-8/12" />
          <Skeleton className="h-5 w-5/12" />
        </div>
        <div className="flex flex-wrap gap-5">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-28" />
        </div>
      </div>
    </article>
  )
}
