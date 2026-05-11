import type { ReactNode } from 'react'

type AppLayoutProps = {
  children: ReactNode
  actions?: ReactNode
  maxWidth?: 'default' | 'narrow'
}

const maxWidthClass = {
  default: 'max-w-6xl',
  narrow: 'max-w-3xl',
}

export function AppLayout({
  children,
  actions,
  maxWidth = 'default',
}: AppLayoutProps) {
  return (
    <main
      className={`mx-auto flex min-h-screen w-full ${maxWidthClass[maxWidth]} flex-col px-5 pb-8 md:px-6 md:pb-10`}
    >
      {/* Shared sticky header used by both list and detail pages. */}
      <header className="sticky top-0 z-20 -mx-5 flex flex-col gap-6 border-b bg-background/95 px-5 py-5 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:-mx-6 md:px-6 md:py-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-4xl font-semibold tracking-normal md:text-5xl">
              AIPIA News
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
              Hacker News stories collected into a fast, cached reading view.
            </p>
          </div>
          {actions}
        </div>
      </header>

      {children}
    </main>
  )
}
